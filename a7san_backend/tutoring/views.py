from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q

from accounts.models import ProfessorProfile
from .models import TutoringOffer
from .serializers import (
    ProfessorProfileSerializer,
    TutoringOfferSerializer,
    TutoringOfferWriteSerializer,
)


class IsProfessor(permissions.BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == 'professor'
            and hasattr(request.user, 'professor_profile')
        )


class ProfessorListView(generics.ListAPIView):
    serializer_class = ProfessorProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = ProfessorProfile.objects.select_related('user').prefetch_related('offers')
        prof_type = self.request.query_params.get('type')
        city = self.request.query_params.get('city')
        subject = self.request.query_params.get('subject')

        if prof_type in ('platform', 'freelance'):
            qs = qs.filter(professor_type=prof_type)
        if city:
            qs = qs.filter(city__icontains=city)
        if subject:
            qs = qs.filter(
                Q(subjects_taught__icontains=subject)
                | Q(offers__subject__icontains=subject, offers__is_active=True)
            ).distinct()
        return qs


class TutoringOfferListView(generics.ListAPIView):
    serializer_class = TutoringOfferSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = TutoringOffer.objects.filter(is_active=True).select_related(
            'professor__user', 'filiere'
        )
        prof_type = self.request.query_params.get('type')
        subject = self.request.query_params.get('subject')
        city = self.request.query_params.get('city')
        mode = self.request.query_params.get('mode')

        if prof_type in ('platform', 'freelance'):
            qs = qs.filter(professor__professor_type=prof_type)
        if subject:
            qs = qs.filter(subject__icontains=subject)
        if city:
            qs = qs.filter(Q(city__icontains=city) | Q(professor__city__icontains=city))
        if mode in ('online', 'presentiel', 'both'):
            qs = qs.filter(mode=mode)
        return qs


class MyTutoringOffersView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated, IsProfessor]

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return TutoringOfferWriteSerializer
        return TutoringOfferSerializer

    def get_queryset(self):
        return TutoringOffer.objects.filter(
            professor=self.request.user.professor_profile
        ).select_related('professor__user', 'filiere')

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        offer = serializer.save()
        return Response(
            TutoringOfferSerializer(offer).data,
            status=status.HTTP_201_CREATED,
        )


class TutoringOfferDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [permissions.IsAuthenticated, IsProfessor]

    def get_serializer_class(self):
        if self.request.method in ('PUT', 'PATCH'):
            return TutoringOfferWriteSerializer
        return TutoringOfferSerializer

    def get_queryset(self):
        return TutoringOffer.objects.filter(professor=self.request.user.professor_profile)

    def perform_destroy(self, instance):
        instance.is_active = False
        instance.save()


class MyProfessorProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsProfessor]

    def get(self, request):
        return Response(ProfessorProfileSerializer(request.user.professor_profile).data)

    def patch(self, request):
        profile = request.user.professor_profile
        for field in ('bio', 'city', 'subjects_taught', 'years_experience'):
            if field in request.data:
                setattr(profile, field, request.data[field])
        profile.save()
        return Response(ProfessorProfileSerializer(profile).data)
