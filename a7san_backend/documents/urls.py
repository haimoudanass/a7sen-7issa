from django.urls import path
from .views import (
    PdfDocumentListView, PdfDocumentDetailView, PdfDocumentDownloadView,
    PdfDocumentViewView,  # <-- importer
    FavoriteListView, FavoriteDeleteView
)

urlpatterns = [
    path('', PdfDocumentListView.as_view(), name='document-list'),
    path('<int:pk>/', PdfDocumentDetailView.as_view(), name='document-detail'),
    path('<int:pk>/download/', PdfDocumentDownloadView.as_view(), name='document-download'),
    path('<int:pk>/view/', PdfDocumentViewView.as_view(), name='document-view'),  # <-- nouvelle route
    path('favorites/', FavoriteListView.as_view(), name='favorite-list'),
    path('favorites/<int:pk>/', FavoriteDeleteView.as_view(), name='favorite-delete'),
]