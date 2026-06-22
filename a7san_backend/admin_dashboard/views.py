from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from accounts.models import User
from documents.models import PdfDocument
from academique.models import Filiere, Year, Subject

class AdminStatsView(generics.GenericAPIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        stats = {
            'students': User.objects.filter(role='student').count(),
            'admins': User.objects.filter(role='admin').count(),
            'documents': PdfDocument.objects.count(),
            'filieres': Filiere.objects.count(),
            'years': Year.objects.count(),
            'subjects': Subject.objects.count(),
            'total_downloads': PdfDocument.objects.aggregate(models.Sum('download_count'))['download_count__sum'] or 0,
            'total_views': PdfDocument.objects.aggregate(models.Sum('views'))['views__sum'] or 0,
        }
        return Response(stats)