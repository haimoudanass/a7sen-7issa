from django.db import models
from academique.models import Subject
from accounts.models import User

class PdfDocument(models.Model):
    TYPE_CHOICES = (('national','National'), ('rattrapage','Rattrapage'))
    title = models.CharField(max_length=255, db_index=True)
    file = models.FileField(upload_to='pdfs/')
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE, related_name='documents', db_index=True)
    document_type = models.CharField(max_length=20, choices=TYPE_CHOICES, db_index=True)
    year = models.ForeignKey('academique.Year', on_delete=models.CASCADE, db_index=True)
    upload_date = models.DateTimeField(auto_now_add=True)
    download_count = models.IntegerField(default=0)
    views = models.IntegerField(default=0)

    class Meta:
        ordering = ['-upload_date']

    def __str__(self):
        return self.title

class Favorite(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='favorites', db_index=True)
    document = models.ForeignKey(PdfDocument, on_delete=models.CASCADE, related_name='favorited_by', db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['student', 'document']
        ordering = ['-created_at']