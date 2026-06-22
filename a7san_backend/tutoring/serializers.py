from rest_framework import serializers
from accounts.models import ProfessorProfile, User
from .models import TutoringOffer


class ProfessorUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'email', 'phone', 'avatar']


class ProfessorProfileSerializer(serializers.ModelSerializer):
    user = ProfessorUserSerializer(read_only=True)
    professor_type_display = serializers.CharField(source='get_professor_type_display', read_only=True)
    offers_count = serializers.SerializerMethodField()

    class Meta:
        model = ProfessorProfile
        fields = [
            'id', 'user', 'professor_type', 'professor_type_display',
            'bio', 'city', 'subjects_taught', 'years_experience',
            'is_verified', 'offers_count', 'created_at',
        ]

    def get_offers_count(self, obj):
        return obj.offers.filter(is_active=True).count()


class TutoringOfferSerializer(serializers.ModelSerializer):
    professor = ProfessorProfileSerializer(read_only=True)
    filiere_name = serializers.CharField(source='filiere.name', read_only=True, default=None)
    mode_display = serializers.CharField(source='get_mode_display', read_only=True)

    class Meta:
        model = TutoringOffer
        fields = [
            'id', 'professor', 'title', 'description', 'subject',
            'filiere', 'filiere_name', 'mode', 'mode_display',
            'price_per_hour', 'schedule', 'city', 'is_active',
            'created_at', 'updated_at',
        ]


class TutoringOfferWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = TutoringOffer
        fields = [
            'title', 'description', 'subject', 'filiere',
            'mode', 'price_per_hour', 'schedule', 'city', 'is_active',
        ]

    def create(self, validated_data):
        professor = self.context['request'].user.professor_profile
        return TutoringOffer.objects.create(professor=professor, **validated_data)
