from rest_framework import generics, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Filiere, Year, Subject
from .serializers import FiliereSerializer, YearSerializer, SubjectSerializer

class FiliereListView(generics.ListAPIView):
    queryset = Filiere.objects.all()
    serializer_class = FiliereSerializer
    permission_classes = [permissions.AllowAny]

class YearListView(generics.ListAPIView):
    queryset = Year.objects.all()
    serializer_class = YearSerializer
    permission_classes = [permissions.AllowAny]

class SubjectListView(generics.ListAPIView):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['filiere', 'year', 'type']
    search_fields = ['name']
    pagination_class = None   # <--- AJOUTER CETTE LIGNE