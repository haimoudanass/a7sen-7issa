from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User, StudentProfile, ProfessorProfile

class UserSerializer(serializers.ModelSerializer):
    professor_type = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name', 'phone', 'role', 'avatar', 'professor_type']

    def get_professor_type(self, obj):
        if obj.role == 'professor' and hasattr(obj, 'professor_profile'):
            return obj.professor_profile.professor_type
        return None

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    confirm_password = serializers.CharField(write_only=True)
    filiere_id = serializers.IntegerField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['email', 'password', 'confirm_password', 'first_name', 'last_name',
                  'phone', 'filiere_id']

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({"password": "Les mots de passe ne correspondent pas"})
        return data

    def create(self, validated_data):
        validated_data.pop('confirm_password')
        filiere_id = validated_data.pop('filiere_id')

        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            phone=validated_data.get('phone', ''),
            role='student'
        )

        StudentProfile.objects.create(user=user, filiere_id=filiere_id)
        return user


class RegisterProfessorSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    confirm_password = serializers.CharField(write_only=True)
    professor_type = serializers.ChoiceField(
        choices=ProfessorProfile.TYPE_CHOICES,
        default=ProfessorProfile.TYPE_FREELANCE,
    )
    bio = serializers.CharField(required=False, allow_blank=True, default='')
    city = serializers.CharField(required=False, default='Casablanca')
    subjects_taught = serializers.CharField(required=False, allow_blank=True, default='')
    years_experience = serializers.IntegerField(required=False, default=0, min_value=0)

    class Meta:
        model = User
        fields = [
            'email', 'password', 'confirm_password', 'first_name', 'last_name',
            'phone', 'professor_type', 'bio', 'city', 'subjects_taught', 'years_experience',
        ]

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({'password': 'Les mots de passe ne correspondent pas'})
        return data

    def create(self, validated_data):
        validated_data.pop('confirm_password')
        professor_type = validated_data.pop('professor_type', ProfessorProfile.TYPE_FREELANCE)
        bio = validated_data.pop('bio', '')
        city = validated_data.pop('city', 'Casablanca')
        subjects_taught = validated_data.pop('subjects_taught', '')
        years_experience = validated_data.pop('years_experience', 0)

        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            phone=validated_data.get('phone', ''),
            role='professor',
        )

        ProfessorProfile.objects.create(
            user=user,
            professor_type=professor_type,
            bio=bio,
            city=city,
            subjects_taught=subjects_taught,
            years_experience=years_experience,
            is_verified=(professor_type == ProfessorProfile.TYPE_PLATFORM),
        )
        return user