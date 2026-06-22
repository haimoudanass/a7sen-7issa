from django.conf import settings
from django.shortcuts import get_object_or_404
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .gemini import GeminiError, generate_reply, make_conversation_title
from .models import ChatMessage, Conversation
from .serializers import ConversationDetailSerializer, ConversationListSerializer


class ConversationListView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        conversations = Conversation.objects.filter(user=request.user)
        return Response(ConversationListSerializer(conversations, many=True).data)

    def post(self, request):
        language_mode = request.data.get('language_mode', 'fr')
        if language_mode not in ('fr', 'darija'):
            language_mode = 'fr'
        conversation = Conversation.objects.create(
            user=request.user,
            language_mode=language_mode,
        )
        return Response(ConversationDetailSerializer(conversation).data, status=status.HTTP_201_CREATED)


class ConversationDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        conversation = get_object_or_404(Conversation, pk=pk, user=request.user)
        return Response(ConversationDetailSerializer(conversation).data)

    def delete(self, request, pk):
        conversation = get_object_or_404(Conversation, pk=pk, user=request.user)
        conversation.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class ChatView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        message = (request.data.get('message') or '').strip()
        conversation_id = request.data.get('conversation_id')
        language_mode = request.data.get('language_mode', 'fr')

        if language_mode not in ('fr', 'darija'):
            language_mode = 'fr'

        if not message:
            return Response({'error': 'Message vide.'}, status=status.HTTP_400_BAD_REQUEST)

        if conversation_id:
            conversation = get_object_or_404(Conversation, pk=conversation_id, user=request.user)
            if conversation.language_mode != language_mode:
                conversation.language_mode = language_mode
                conversation.save(update_fields=['language_mode', 'updated_at'])
        else:
            conversation = Conversation.objects.create(
                user=request.user,
                title=make_conversation_title(message),
                language_mode=language_mode,
            )

        history = [
            {'role': msg.role, 'content': msg.content}
            for msg in conversation.messages.all()
        ]

        is_first_message = len(history) == 0

        try:
            reply = generate_reply(
                api_key=settings.GEMINI_API_KEY,
                message=message,
                history=history,
                language_mode=language_mode,
            )
        except GeminiError as exc:
            code = exc.status_code if 400 <= exc.status_code < 600 else status.HTTP_502_BAD_GATEWAY
            return Response({'error': str(exc)}, status=code)

        ChatMessage.objects.create(conversation=conversation, role='user', content=message)
        ChatMessage.objects.create(conversation=conversation, role='ai', content=reply)

        if is_first_message:
            conversation.title = make_conversation_title(message)
        conversation.language_mode = language_mode
        conversation.save(update_fields=['title', 'language_mode', 'updated_at'])

        return Response({
            'reply': reply,
            'conversation_id': conversation.id,
            'title': conversation.title,
            'language_mode': conversation.language_mode,
        })
