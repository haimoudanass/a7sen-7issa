from django.contrib import admin
from .models import TutoringOffer


@admin.register(TutoringOffer)
class TutoringOfferAdmin(admin.ModelAdmin):
    list_display = ('title', 'professor', 'subject', 'mode', 'price_per_hour', 'is_active')
    list_filter = ('mode', 'is_active', 'professor__professor_type')
    search_fields = ('title', 'subject', 'professor__user__email')
