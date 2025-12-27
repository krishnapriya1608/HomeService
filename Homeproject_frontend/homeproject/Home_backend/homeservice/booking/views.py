from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Booking
from .serializers import BookingSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_booking(request):
    serializer = BookingSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_bookings_by_service(request, service_id):
    bookings = Booking.objects.filter(service_id=service_id)\
                              .select_related("user", "service")\
                              .order_by("-created_at")

    serializer = BookingSerializer(bookings, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_booking_list(request):
    bookings = Booking.objects.filter(
        user=request.user
    ).order_by("-created_at")

    serializer = BookingSerializer(bookings, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_booking_list(request):
    # Filters
    status = request.GET.get("status")
    service_id = request.GET.get("service")
    category_id = request.GET.get("category")
    customer_id = request.GET.get("customer")
    date = request.GET.get("date")

    bookings = Booking.objects.all().select_related("user", "service", "service__category")

    if status:
        bookings = bookings.filter(status=status)
    if service_id:
        bookings = bookings.filter(service_id=service_id)
    if category_id:
        bookings = bookings.filter(service__category_id=category_id)
    if customer_id:
        bookings = bookings.filter(user_id=customer_id)
    if date:
        bookings = bookings.filter(date=date)

    serializer = BookingSerializer(bookings, many=True)
    return Response(serializer.data)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_booking_status(request, booking_id):
    booking = Booking.objects.get(id=booking_id)
    status = request.data.get("status")
    if status in [choice[0] for choice in Booking.STATUS_CHOICES]:
        booking.status = status
        booking.save()
        return Response({"success": True, "status": booking.status})
    return Response({"error": "Invalid status"}, status=400)
