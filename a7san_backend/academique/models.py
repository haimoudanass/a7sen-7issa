from django.db import models

class Filiere(models.Model):
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    order_index = models.IntegerField(default=0)

    class Meta:
        ordering = ['order_index']

    def __str__(self):
        return self.name

class Year(models.Model):
    label = models.CharField(max_length=50)
    order_index = models.IntegerField()

    class Meta:
        ordering = ['order_index']

    def __str__(self):
        return self.label

class Subject(models.Model):
    TYPE_CHOICES = (('normal','Normal (Arabe)'), ('biof','BIOF (Français)'))  # <-- AVANT le champ
    name = models.CharField(max_length=200, db_index=True)
    filiere = models.ForeignKey(Filiere, on_delete=models.CASCADE, related_name='subjects', db_index=True)
    year = models.ForeignKey(Year, on_delete=models.CASCADE, related_name='subjects', db_index=True)
    type = models.CharField(max_length=10, choices=TYPE_CHOICES, db_index=True)

    class Meta:
        unique_together = ['filiere', 'year', 'name']
        ordering = ['filiere', 'name']

    def __str__(self):
        return f"{self.name} ({self.get_type_display()})"