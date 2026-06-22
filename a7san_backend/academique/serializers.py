from rest_framework import serializers
from .models import Filiere, Year, Subject

class FiliereSerializer(serializers.ModelSerializer):
    class Meta:
        model = Filiere
        fields = ['id', 'name', 'slug', 'order_index']

class YearSerializer(serializers.ModelSerializer):
    class Meta:
        model = Year
        fields = ['id', 'label', 'order_index']

class SubjectSerializer(serializers.ModelSerializer):
    filiere_name = serializers.CharField(source='filiere.name', read_only=True)
    year_label = serializers.CharField(source='year.label', read_only=True)
    class Meta:
        model = Subject
        fields = ['id', 'name', 'filiere', 'filiere_name', 'year', 'year_label', 'type']