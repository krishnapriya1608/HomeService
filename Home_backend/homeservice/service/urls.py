from django.urls import path
from .views import category_list, services_by_category, service_crud,admin_services  # function-based view

urlpatterns = [
    path('categories/', category_list),
    path('services/<int:category_id>/', services_by_category),
    path('service/<int:category_id>/', admin_services),
    path('service-crud/<int:pk>/', service_crud),
    path('service-crud/', service_crud),
]
