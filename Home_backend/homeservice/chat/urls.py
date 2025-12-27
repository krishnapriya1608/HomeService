from django.urls import path
from . import views

urlpatterns = [
    # User
    path("threads/", views.user_threads),
    path("threads/<int:thread_id>/message/", views.user_send_message),
        path("providers/", views.providers_list),  
    # Provider
    path("provider/threads/", views.provider_threads),
    path("provider/threads/<int:thread_id>/reply/", views.provider_reply),
]
