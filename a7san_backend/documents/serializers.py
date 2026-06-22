from rest_framework import serializers
from .models import PdfDocument, Favorite

class PdfDocumentSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source='subject.name', read_only=True)
    filiere_name = serializers.CharField(source='subject.filiere.name', read_only=True)
    year_label = serializers.CharField(source='year.label', read_only=True)
    file_url = serializers.SerializerMethodField()
    is_favorite = serializers.SerializerMethodField()

    class Meta:
        model = PdfDocument
        fields = ['id', 'title', 'file', 'file_url', 'subject', 'subject_name',
                  'filiere_name', 'year', 'year_label', 'document_type',
                  'upload_date', 'download_count', 'views', 'is_favorite']

    def get_file_url(self, obj):
        request = self.context.get('request')
        return request.build_absolute_uri(obj.file.url) if request and obj.file else None

    def get_is_favorite(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return Favorite.objects.filter(student=request.user, document=obj).exists()
        return False

class FavoriteSerializer(serializers.ModelSerializer):
    document_detail = PdfDocumentSerializer(source='document', read_only=True)

    class Meta:
        model = Favorite
        fields = ['id', 'document', 'document_detail', 'created_at']