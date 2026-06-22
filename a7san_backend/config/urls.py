from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/academique/', include('academique.urls')),
    path('api/documents/', include('documents.urls')),
    path('api/admin/', include('admin_dashboard.urls')),
    path('api/assistant/', include('assistant.urls')),
    path('api/tutoring/', include('tutoring.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)