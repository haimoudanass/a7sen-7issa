from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser
from django.db import models

class City(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(unique=True)
    def __str__(self): return self.name

class User(AbstractUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('student', 'Étudiant'),
        ('professor', 'Professeur'),
    )
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    phone = models.CharField(max_length=20, blank=True, null=True)
   
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    is_active = models.BooleanField(default=True)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
    def __str__(self): return self.email

class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    filiere = models.ForeignKey('academique.Filiere', on_delete=models.CASCADE, null=True, blank=True)
    year = models.ForeignKey('academique.Year', on_delete=models.CASCADE, null=True, blank=True)


class ProfessorProfile(models.Model):
    TYPE_PLATFORM = 'platform'
    TYPE_FREELANCE = 'freelance'
    TYPE_CHOICES = (
        (TYPE_PLATFORM, 'Professeur A7san'),
        (TYPE_FREELANCE, 'Professeur freelance'),
    )

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='professor_profile')
    professor_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default=TYPE_FREELANCE)
    bio = models.TextField(blank=True)
    city = models.CharField(max_length=100, default='Casablanca')
    subjects_taught = models.CharField(max_length=500, blank=True, help_text='Matières enseignées')
    years_experience = models.PositiveIntegerField(default=0)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.get_full_name()} ({self.get_professor_type_display()})"