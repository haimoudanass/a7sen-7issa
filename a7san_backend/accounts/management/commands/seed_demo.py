from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from academique.models import Filiere
from accounts.models import StudentProfile

User = get_user_model()


class Command(BaseCommand):
    help = 'Crée ou réinitialise les comptes démo étudiant et professeur'

    def handle(self, *args, **options):
        filiere = Filiere.objects.first()
        if not filiere:
            self.stdout.write(self.style.ERROR('Aucune filière en base. Lancez les migrations et le seed académique.'))
            return

        student, created = User.objects.get_or_create(
            email='student@a7san.ma',
            defaults={
                'username': 'student@a7san.ma',
                'first_name': 'Yassine',
                'last_name': 'El Amrani',
                'role': 'student',
            },
        )
        student.set_password('student1234')
        student.role = 'student'
        student.first_name = student.first_name or 'Yassine'
        student.last_name = student.last_name or 'El Amrani'
        student.save()

        StudentProfile.objects.update_or_create(
            user=student,
            defaults={'filiere': filiere},
        )

        action = 'créé' if created else 'mis à jour'
        self.stdout.write(self.style.SUCCESS(
            f'Étudiant {action}: student@a7san.ma / student1234'
        ))
        self.stdout.write(self.style.SUCCESS(
            'Professeur démo: prof.math@a7san.ma / prof1234 (voir seed_tutoring)'
        ))
