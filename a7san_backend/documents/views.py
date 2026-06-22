from rest_framework import generics, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from django.http import FileResponse
from .models import PdfDocument, Favorite
from .serializers import PdfDocumentSerializer, FavoriteSerializer
from rest_framework.response import Response

class PdfDocumentListView(generics.ListAPIView):
    queryset = PdfDocument.objects.all().order_by('-upload_date')
    serializer_class = PdfDocumentSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['subject__filiere', 'subject', 'year', 'document_type', 'subject__type', 'subject__name']
    search_fields = ['title']

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context
      
class PdfDocumentDetailView(generics.RetrieveAPIView):
    queryset = PdfDocument.objects.all()
    serializer_class = PdfDocumentSerializer
    permission_classes = [permissions.AllowAny]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views += 1
        instance.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

class PdfDocumentDownloadView(generics.GenericAPIView):
    queryset = PdfDocument.objects.all()
    permission_classes = [permissions.AllowAny]

    def get(self, request, *args, **kwargs):
        doc = self.get_object()
        doc.download_count += 1
        doc.save()
        response = FileResponse(doc.file.open('rb'), as_attachment=True, filename=doc.file.name.split('/')[-1])
        return response

# --- NOUVELLE VUE POUR LA VISUALISATION EN LIGNE ---
class PdfDocumentViewView(generics.GenericAPIView):
    queryset = PdfDocument.objects.all()
    permission_classes = [permissions.AllowAny]

    def get(self, request, *args, **kwargs):
        doc = self.get_object()
        response = FileResponse(doc.file.open('rb'), content_type='application/pdf')
        response['Content-Disposition'] = f'inline; filename="{doc.file.name.split("/")[-1]}"'
        return response

class FavoriteListView(generics.ListCreateAPIView):
    serializer_class = FavoriteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Favorite.objects.filter(student=self.request.user)

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

class FavoriteDeleteView(generics.DestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Favorite.objects.filter(student=self.request.user)