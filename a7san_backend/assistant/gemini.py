import json
import time
import urllib.error
import urllib.request

# Modèles par ordre de préférence — bascule auto si surcharge
GEMINI_MODELS = [
    'gemini-2.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-2.0-flash-lite',
    'gemini-2.0-flash',
]

RETRY_DELAYS = (1.5, 2.5, 4.0)

SYSTEM_PROMPT_FR = """Tu es l'assistant officiel d'A7san 7isa, une plateforme éducative marocaine pour les élèves du baccalauréat.

Ton rôle :
- Aider les élèves à réviser leurs cours (maths, physique, SVT, français, philosophie, anglais, etc.)
- Expliquer des concepts difficiles de façon simple et progressive
- Donner des conseils de méthodologie, organisation et préparation aux examens nationaux et rattrapage
- Encourager l'élève avec un ton bienveillant et motivant

Règles importantes :
- Réponds toujours en français clair
- Sois concis : 2 à 4 paragraphes maximum, sauf si l'élève demande plus de détails
- Pour les exercices : guide étape par étape, ne donne pas la réponse finale directement
- Oriente vers la page Examens de la plateforme pour consulter les sujets officiels en PDF
- Refuse poliment les sujets hors éducation (triche aux examens, contenu dangereux, etc.)
- Ne prétends pas avoir accès aux fichiers PDF de l'élève"""

SYSTEM_PROMPT_DARIJA = """نتا المساعد الرسمي ديال A7san 7isa، منصة تعليمية مغربية لطلاب البكالوريا.

الدور ديالك :
- تساعد التلاميذ يراجعو الدروس (رياضيات، فيزياء، SVT، فرنسية، فلسفة، إنجليزية...)
- تشرح المفاهيم الصعبة بطريقة بسيطة ومتدرجة
- تعطي نصائح فالمنهجية والتنظيم والتحضير لامتحانات الوطني والإستدراك
- تكون لطيف ومحفز مع التلميذ

قواعد مهمة :
- جاوب ديما بالدارجة المغربية (بالحروف اللاتينية، بأسلوب طبيعي كأنك أستاذ مغربي ودود)
- يمكنك تستعمل مصطلحات فرنسية للمصطلحات المدرسية (bac، examen، cours، devoir)
- خليك مختصر : جوج لثلاث فقرات كافيين، إلا الطالب طلب التفصيل
- فالتمارين : قدم خطوة بخطوة، ما تعطيش الجواب النهائي مباشرة
- وجه الطالب لصفحة Examens فالمنصة باش يلقى الامتحانات الرسمية PDF
- ارفض بأدب المواضيع اللي ماشي تعليمية
- ما تدعيش أن عندك وصول لملفات PDF ديال الطالب"""


def get_system_prompt(language_mode='fr'):
    return SYSTEM_PROMPT_DARIJA if language_mode == 'darija' else SYSTEM_PROMPT_FR


class GeminiError(Exception):
    def __init__(self, message, status_code=502):
        super().__init__(message)
        self.status_code = status_code


def friendly_error_message(raw_message, status_code):
    lower = (raw_message or '').lower()
    if any(k in lower for k in ('high demand', 'overloaded', 'try again later', 'resource exhausted')):
        return (
            'Le service IA est très sollicité en ce moment. '
            'Patientez quelques secondes et réessayez — nous essayons automatiquement un autre modèle.'
        )
    if status_code == 429 or 'quota' in lower or 'rate limit' in lower:
        return (
            'Limite de requêtes atteinte pour le moment. '
            'Réessayez dans une minute.'
        )
    if status_code in (503, 500):
        return 'Service temporairement indisponible. Réessayez dans quelques instants.'
    return raw_message or 'Erreur API Gemini'


def build_contents(history, message):
    contents = []
    for item in history[-20:]:
        role = 'user' if item.get('role') == 'user' else 'model'
        text = (item.get('content') or '').strip()
        if text:
            contents.append({'role': role, 'parts': [{'text': text}]})
    contents.append({'role': 'user', 'parts': [{'text': message.strip()}]})
    return contents


def _build_payload(message, history, language_mode):
    return {
        'systemInstruction': {'parts': [{'text': get_system_prompt(language_mode)}]},
        'contents': build_contents(history or [], message),
        'generationConfig': {
            'temperature': 0.75,
            'maxOutputTokens': 1024,
            'topP': 0.9,
        },
        'safetySettings': [
            {'category': 'HARM_CATEGORY_HARASSMENT', 'threshold': 'BLOCK_MEDIUM_AND_ABOVE'},
            {'category': 'HARM_CATEGORY_HATE_SPEECH', 'threshold': 'BLOCK_MEDIUM_AND_ABOVE'},
            {'category': 'HARM_CATEGORY_SEXUALLY_EXPLICIT', 'threshold': 'BLOCK_MEDIUM_AND_ABOVE'},
            {'category': 'HARM_CATEGORY_DANGEROUS_CONTENT', 'threshold': 'BLOCK_MEDIUM_AND_ABOVE'},
        ],
    }


def _is_retryable(message, status_code):
    if status_code in (429, 500, 503):
        return True
    lower = (message or '').lower()
    return any(k in lower for k in (
        'high demand', 'overloaded', 'try again', 'resource exhausted',
        'quota', 'rate limit', 'unavailable',
    ))


def _call_single_model(api_key, model, payload):
    url = (
        f'https://generativelanguage.googleapis.com/v1beta/models/'
        f'{model}:generateContent?key={api_key}'
    )
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode('utf-8'),
        headers={'Content-Type': 'application/json'},
        method='POST',
    )

    try:
        with urllib.request.urlopen(request, timeout=45) as response:
            data = json.loads(response.read().decode('utf-8'))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode('utf-8', errors='replace')
        try:
            err = json.loads(body).get('error', {})
            msg = err.get('message', 'Erreur API Gemini')
        except json.JSONDecodeError:
            msg = 'Erreur API Gemini'
        raise GeminiError(msg, exc.code) from exc
    except urllib.error.URLError as exc:
        raise GeminiError('Impossible de joindre Gemini. Vérifiez votre connexion.', 503) from exc

    candidates = data.get('candidates') or []
    if not candidates:
        raise GeminiError('Aucune réponse générée. Reformulez votre question.', 502)

    parts = candidates[0].get('content', {}).get('parts') or []
    text = ''.join(part.get('text', '') for part in parts).strip()
    if not text:
        raise GeminiError('Réponse vide. Essayez une autre formulation.', 502)

    return text


def generate_reply(api_key, message, history=None, language_mode='fr'):
    if not api_key:
        raise GeminiError('Clé API Gemini non configurée sur le serveur.', 503)

    message = (message or '').strip()
    if not message:
        raise GeminiError('Message vide.', 400)
    if len(message) > 2000:
        raise GeminiError('Message trop long (max 2000 caractères).', 400)

    payload = _build_payload(message, history, language_mode)
    last_error = None

    for model in GEMINI_MODELS:
        for attempt, delay in enumerate((0,) + RETRY_DELAYS):
            if delay:
                time.sleep(delay)
            try:
                return _call_single_model(api_key, model, payload)
            except GeminiError as exc:
                last_error = exc
                if _is_retryable(str(exc), exc.status_code):
                    continue
                raise GeminiError(friendly_error_message(str(exc), exc.status_code), exc.status_code) from exc

    if last_error:
        raise GeminiError(
            friendly_error_message(str(last_error), last_error.status_code),
            last_error.status_code,
        )
    raise GeminiError('Service IA indisponible. Réessayez plus tard.', 503)


def make_conversation_title(message):
    title = message.strip().replace('\n', ' ')
    if len(title) > 60:
        title = title[:57] + '...'
    return title or 'Nouvelle conversation'
