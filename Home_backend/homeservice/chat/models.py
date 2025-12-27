from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL

class Thread(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="user_threads")
    provider = models.ForeignKey(User, on_delete=models.CASCADE, related_name="provider_threads")
    title = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title}"


class Message(models.Model):
    thread = models.ForeignKey(Thread, on_delete=models.CASCADE, related_name="messages")
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def sender_role(self):
        return "admin" if self.sender_id == self.thread.provider_id else "user"

    @property
    def sender_name(self):
        return self.sender.username
