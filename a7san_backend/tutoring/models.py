from django.db import models
from accounts.models import ProfessorProfile
from academique.models import Filiere


class TutoringOffer(models.Model):
    MODE_ONLINE = 'online'
    MODE_PRESENTIEL = 'presentiel'
    MODE_BOTH = 'both'
    MODE_CHOICES = (
        (MODE_ONLINE, 'En ligne'),
        (MODE_PRESENTIEL, 'Présentiel'),
        (MODE_BOTH, 'En ligne & présentiel'),
    )

    professor = models.ForeignKey(
        ProfessorProfile,
        on_delete=models.CASCADE,
        related_name='offers',
    )
    title = models.CharField(max_length=200)
    description = models.TextField()
    subject = models.CharField(max_length=120)
    filiere = models.ForeignKey(Filiere, on_delete=models.SET_NULL, null=True, blank=True)
    mode = models.CharField(max_length=20, choices=MODE_CHOICES, default=MODE_BOTH)
    price_per_hour = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    schedule = models.CharField(max_length=300, blank=True)
    city = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
