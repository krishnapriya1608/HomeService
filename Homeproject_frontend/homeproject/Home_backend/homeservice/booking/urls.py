from django.urls import path
from .views import (
    create_booking,
    admin_bookings_by_service,
    user_booking_list,
    admin_booking_list, update_booking_status

)

urlpatterns = [
    path("bookings/", create_booking, name="create-booking"),
    path("admin/bookings/service/<int:service_id>/", admin_bookings_by_service, name="admin_bookings_by_service"),
    path("my-bookings/", user_booking_list, name="user-bookings"),
    path("admin/bookings/", admin_booking_list, name="admin-bookings"),
path("admin/bookings/<int:booking_id>/status/", update_booking_status, name="update-booking-status")

]
