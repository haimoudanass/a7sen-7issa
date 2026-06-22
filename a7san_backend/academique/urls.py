from django.urls import path
from .views import FiliereListView, YearListView, SubjectListView

urlpatterns = [
    path('filieres/', FiliereListView.as_view(), name='filiere-list'),
    path('years/', YearListView.as_view(), name='year-list'),
    path('subjects/', SubjectListView.as_view(), name='subject-list'),
]