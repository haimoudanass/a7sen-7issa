from django.urls import path
from .views import (
    ProfessorListView,
    TutoringOfferListView,
    MyTutoringOffersView,
    TutoringOfferDetailView,
    MyProfessorProfileView,
)

urlpatterns = [
    path('professors/', ProfessorListView.as_view(), name='tutoring-professors'),
    path('offers/', TutoringOfferListView.as_view(), name='tutoring-offers'),
    path('my-offers/', MyTutoringOffersView.as_view(), name='tutoring-my-offers'),
    path('my-offers/<int:pk>/', TutoringOfferDetailView.as_view(), name='tutoring-offer-detail'),
    path('my-profile/', MyProfessorProfileView.as_view(), name='tutoring-my-profile'),
]
