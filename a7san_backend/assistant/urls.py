from django.urls import path
from .views import ChatView, ConversationDetailView, ConversationListView

urlpatterns = [
    path('chat/', ChatView.as_view(), name='assistant-chat'),
    path('conversations/', ConversationListView.as_view(), name='assistant-conversations'),
    path('conversations/<int:pk>/', ConversationDetailView.as_view(), name='assistant-conversation-detail'),
]
