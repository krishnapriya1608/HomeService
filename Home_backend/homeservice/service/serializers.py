from rest_framework import serializers
from service.models import Category,Service

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'image']

class ServiceSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(source='created_by.username', read_only=True)

    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'price', 'image', 'provider_name', 'category']


