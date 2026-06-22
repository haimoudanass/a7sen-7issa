from django.contrib import admin
from .models import ChatMessage, Conversation


class ChatMessageInline(admin.TabularInline):
    model = ChatMessage
    extra = 0
    readonly_fields = ('role', 'content', 'created_at')


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    list_display = ('title', 'user', 'language_mode', 'updated_at')
    list_filter = ('language_mode',)
    search_fields = ('title', 'user__email')
    inlines = [ChatMessageInline]
