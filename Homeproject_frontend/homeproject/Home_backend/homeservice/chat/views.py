from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import Thread, Message
from .serializers import ThreadSerializer, MessageSerializer
from django.contrib.auth import get_user_model

# List user's threads or create a new thread with a specific provider
@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def user_threads(request):
    if request.method == "GET":
        threads = Thread.objects.filter(user=request.user)
        return Response(ThreadSerializer(threads, many=True).data)

    # POST: create a thread for a specific provider
    provider_id = request.data.get("provider_id")
    title = request.data.get("title")
    if not provider_id or not title:
        return Response({"error": "provider_id and title required"}, status=status.HTTP_400_BAD_REQUEST)

    thread = Thread.objects.create(user=request.user, provider_id=provider_id, title=title)
    return Response(ThreadSerializer(thread).data, status=status.HTTP_201_CREATED)

# Send message to a specific thread
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def user_send_message(request, thread_id):
    thread = get_object_or_404(Thread, id=thread_id, user=request.user)
    message_text = request.data.get("message")
    if not message_text:
        return Response({"error": "Message cannot be empty"}, status=status.HTTP_400_BAD_REQUEST)

    msg = Message.objects.create(thread=thread, sender=request.user, message=message_text)
    return Response(MessageSerializer(msg).data, status=status.HTTP_201_CREATED)


# List threads assigned to this provider
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def provider_threads(request):
    threads = Thread.objects.filter(provider=request.user)
    return Response(ThreadSerializer(threads, many=True).data)

# Reply to a specific thread
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def provider_reply(request, thread_id):
    thread = get_object_or_404(Thread, id=thread_id, provider=request.user)
    message_text = request.data.get("message")
    if not message_text:
        return Response({"error": "Message cannot be empty"}, status=status.HTTP_400_BAD_REQUEST)

    msg = Message.objects.create(thread=thread, sender=request.user, message=message_text)
    return Response(MessageSerializer(msg).data, status=status.HTTP_201_CREATED)

User = get_user_model()


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def providers_list(request):
    providers = User.objects.filter(is_service_admin=True)
    data = [{'id': p.id, 'username': p.username} for p in providers]
    return Response(data)


