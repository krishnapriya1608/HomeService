from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source="service.name", read_only=True)
    provider_name = serializers.CharField(source="service.provider.username", read_only=True)


    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["user", "created_at",]

    def validate_status(self, value):
        allowed = ["pending", "confirmed", "completed", "cancelled"]
        if value not in allowed:
            raise serializers.ValidationError("Invalid booking status")
        return value
    

