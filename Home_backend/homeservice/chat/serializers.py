from rest_framework import serializers
from .models import Thread, Message

class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source="sender.username", read_only=True)
    sender_role = serializers.CharField(read_only=True)

    class Meta:
        model = Message
        fields = "__all__"

class ThreadSerializer(serializers.ModelSerializer):
    messages = MessageSerializer(many=True, read_only=True)
    user_name = serializers.CharField(source="user.username", read_only=True)
    provider_name = serializers.CharField(source="provider.username", read_only=True)

    class Meta:
        model = Thread
        fields = "__all__"
