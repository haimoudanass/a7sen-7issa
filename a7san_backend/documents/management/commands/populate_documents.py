import os
import random
import re
from io import BytesIO
from django.core.management.base import BaseCommand
from django.core.files import File
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

from academique.models import Filiere, Year, Subject
from documents.models import PdfDocument


def clean_filename(text):
    """Remplace les caractères interdits par des underscores."""
    return re.sub(r'[^a-zA-Z0-9_\-]', '_', text)


class Command(BaseCommand):
    help = 'Génère des PDF factices avec des noms explicites'

    def handle(self, *args, **options):
        filieres_data = [
            ('SM A', 'arabe'),
            ('SM B', 'arabe'),
            ('PC', 'arabe'),
            ('SVT', 'arabe'),
            ('SM A', 'BIOF'),
            ('SM B', 'BIOF'),
            ('PC', 'BIOF'),
            ('SVT', 'BIOF'),
            ('ECO', 'français'),
        ]

        matieres_by_filiere = {
            'SM A': ['Mathématiques', 'Physique', 'Sciences de l\'ingénieur', 'SVT', 'Philosophie', 'Anglais'],
            'SM B': ['Mathématiques', 'Physique', 'SVT', 'Anglais', 'Philosophie'],
            'PC': ['Physique-Chimie', 'Mathématiques', 'SVT', 'Anglais', 'Philosophie'],
            'SVT': ['SVT', 'Physique', 'Mathématiques', 'Anglais', 'Philosophie'],
            'ECO': ['Économie', 'Gestion', 'Mathématiques', 'Anglais', 'Philosophie'],
        }

        annees = list(range(2014, 2026))

        # Création des filières, années et matières (inchangé)
        filiere_objects = {}
        for nom, lang in filieres_data:
            slug = f"{nom.lower().replace(' ', '_')}_{lang}"
            filiere, _ = Filiere.objects.get_or_create(name=f"{nom} ({lang})", slug=slug)
            filiere_objects[(nom, lang)] = filiere

        year_objects = {}
        for an in annees:
            label = f"{an}-{an+1}"
            year, _ = Year.objects.get_or_create(label=label, order_index=an)
            year_objects[an] = year

        subject_cache = {}
        for nom_filiere, matiere_list in matieres_by_filiere.items():
            for lang in ['arabe', 'BIOF', 'français']:
                if nom_filiere == 'ECO' and lang != 'français':
                    continue
                if nom_filiere != 'ECO' and lang not in ['arabe', 'BIOF']:
                    continue

                type_matiere = 'normal' if lang == 'arabe' else 'biof'
                filiere = filiere_objects[(nom_filiere, lang)]

                for matiere_nom in matiere_list:
                    if lang == 'BIOF':
                        subject_name = f"{matiere_nom} (BIOF)"
                    else:
                        subject_name = matiere_nom

                    for an in annees:
                        year = year_objects[an]
                        key = (nom_filiere, lang, subject_name, an)
                        if key not in subject_cache:
                            subject, _ = Subject.objects.get_or_create(
                                name=subject_name,
                                filiere=filiere,
                                year=year,
                                type=type_matiere
                            )
                            subject_cache[key] = subject

        # Génération des PDF
        pdf_base = os.path.join('media', 'pdfs')
        os.makedirs(pdf_base, exist_ok=True)

        total = 0
        self.stdout.write('Génération des PDF avec noms explicites...')

        for (nom_filiere, lang), filiere in filiere_objects.items():
            type_matiere = 'normal' if lang == 'arabe' else 'biof'
            matiere_list = matieres_by_filiere[nom_filiere]

            for matiere_nom in matiere_list:
                if lang == 'BIOF':
                    subject_name = f"{matiere_nom} (BIOF)"
                else:
                    subject_name = matiere_nom

                for an in annees:
                    types_doc = ['national'] if an == 2025 else ['national', 'rattrapage']

                    for doc_type in types_doc:
                        year = year_objects[an]
                        try:
                            subject = Subject.objects.get(
                                name=subject_name,
                                filiere=filiere,
                                year=year,
                                type=type_matiere
                            )
                        except Subject.DoesNotExist:
                            self.stdout.write(f"⚠️  Matière non trouvée: {subject_name}")
                            continue

                        # --- Construction du nom de fichier ---
                        filiere_clean = clean_filename(f"{nom_filiere}_{lang}")
                        matiere_clean = clean_filename(matiere_nom)
                        year_clean = clean_filename(year.label)
                        file_name = f"{filiere_clean}_{matiere_clean}_{year_clean}_{doc_type}.pdf"

                        # Option 1 : Mettre tous les fichiers à la racine de media/pdfs/
                        # relative_path = file_name

                        # Option 2 : Ranger par filière (dossier)
                        folder_name = clean_filename(f"{nom_filiere}_{lang}")
                        relative_path = os.path.join(folder_name, file_name)

                        # --- Génération du PDF ---
                        buffer = BytesIO()
                        c = canvas.Canvas(buffer, pagesize=A4)
                        c.setFont("Helvetica-Bold", 18)
                        c.drawString(80, 800, f"Examen de {subject_name}")
                        c.setFont("Helvetica", 14)
                        c.drawString(80, 770, f"Filière : {filiere.name}")
                        c.drawString(80, 750, f"Année : {year.label}")
                        c.drawString(80, 730, f"Type : {doc_type}")
                        c.drawString(80, 680, "--- Sujet factice ---")
                        c.drawString(80, 650, "Document généré automatiquement.")
                        c.save()
                        buffer.seek(0)

                        doc = PdfDocument(
                            title=f"Examen {doc_type} {subject_name} {year.label} ({filiere.name})",
                            subject=subject,
                            document_type=doc_type,
                            year=year,
                            download_count=random.randint(0, 100),
                            views=random.randint(0, 500),
                        )

                        doc.file.save(relative_path, File(buffer), save=False)
                        doc.save()

                        total += 1
                        if total % 50 == 0:
                            self.stdout.write(f'{total} documents créés...')

        self.stdout.write(self.style.SUCCESS(f'✅ Génération terminée : {total} documents créés.'))