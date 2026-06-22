from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from accounts.models import ProfessorProfile
from tutoring.models import TutoringOffer

User = get_user_model()

SEED_PROFESSORS = [
    {
        'email': 'prof.math@a7san.ma',
        'first_name': 'Karim',
        'last_name': 'Benali',
        'type': 'platform',
        'city': 'Casablanca',
        'bio': 'Professeur de mathématiques EMSI Roudani. 12 ans d\'expérience préparation bac.',
        'subjects': 'Mathématiques, Physique',
        'years': 12,
        'offers': [
            {
                'title': 'Soutien Math Bac — Sciences Math',
                'description': 'Cours de révision intensive : analyse, algèbre, probabilités. Préparation examens nationaux.',
                'subject': 'Mathématiques',
                'mode': 'both',
                'price': 150,
                'schedule': 'Lun–Mer 17h–20h · Sam 10h–13h',
                'city': 'Casablanca',
            },
        ],
    },
    {
        'email': 'prof.svt@a7san.ma',
        'first_name': 'Sara',
        'last_name': 'Alaoui',
        'type': 'platform',
        'city': 'Casablanca',
        'bio': 'Enseignante SVT à EMSI. Accompagnement personnalisé pour Sciences Exp et SVT BIOF.',
        'subjects': 'SVT, Biologie',
        'years': 8,
        'offers': [
            {
                'title': 'Soutien SVT — Bac Sciences',
                'description': 'Révision génétique, immunologie, géologie. Fiches et exercices type bac.',
                'subject': 'SVT',
                'mode': 'presentiel',
                'price': 130,
                'schedule': 'Mar–Jeu 16h–19h',
                'city': 'Casablanca',
            },
        ],
    },
    {
        'email': 'youssef.freelance@gmail.com',
        'first_name': 'Youssef',
        'last_name': 'Idrissi',
        'type': 'freelance',
        'city': 'Rabat',
        'bio': 'Prof freelance, ancien enseignant lycée. Spécialiste philosophie et français.',
        'subjects': 'Philosophie, Français',
        'years': 6,
        'offers': [
            {
                'title': 'Philosophie Bac — Dissertation',
                'description': 'Méthodologie dissertation et explication de texte. Corrections personnalisées.',
                'subject': 'Philosophie',
                'mode': 'online',
                'price': 100,
                'schedule': 'Flexible · soirées',
                'city': 'Rabat',
            },
        ],
    },
    {
        'email': 'amina.freelance@gmail.com',
        'first_name': 'Amina',
        'last_name': 'Tazi',
        'type': 'freelance',
        'city': 'Casablanca',
        'bio': 'Professeure d\'anglais freelance. Préparation bac et communication orale.',
        'subjects': 'Anglais',
        'years': 5,
        'offers': [
            {
                'title': 'Anglais Bac — Expression orale',
                'description': 'Conversation, compréhension et writing. Sessions individuelles ou petits groupes.',
                'subject': 'Anglais',
                'mode': 'both',
                'price': 120,
                'schedule': 'Sam–Dim',
                'city': 'Casablanca',
            },
        ],
    },
]


class Command(BaseCommand):
    help = 'Crée des professeurs et offres de soutien de démonstration'

    def handle(self, *args, **options):
        created = 0
        for data in SEED_PROFESSORS:
            user, user_created = User.objects.get_or_create(
                email=data['email'],
                defaults={
                    'username': data['email'],
                    'first_name': data['first_name'],
                    'last_name': data['last_name'],
                    'role': 'professor',
                },
            )
            if user_created:
                user.set_password('prof1234')
                user.save()
                created += 1

            profile, _ = ProfessorProfile.objects.update_or_create(
                user=user,
                defaults={
                    'professor_type': data['type'],
                    'bio': data['bio'],
                    'city': data['city'],
                    'subjects_taught': data['subjects'],
                    'years_experience': data['years'],
                    'is_verified': data['type'] == 'platform',
                },
            )

            for offer_data in data['offers']:
                TutoringOffer.objects.get_or_create(
                    professor=profile,
                    title=offer_data['title'],
                    defaults={
                        'description': offer_data['description'],
                        'subject': offer_data['subject'],
                        'mode': offer_data['mode'],
                        'price_per_hour': offer_data['price'],
                        'schedule': offer_data['schedule'],
                        'city': offer_data['city'],
                    },
                )

        self.stdout.write(self.style.SUCCESS(
            f'Professeurs configurés. {created} nouveau(x) compte(s). Mot de passe démo: prof1234'
        ))
