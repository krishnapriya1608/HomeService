from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from service.models import Category,Service
from service.serializers import CategorySerializer,ServiceSerializer
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from accounts.permissions import IsApprovedServiceAdmin
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.decorators import api_view, parser_classes
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

# Create your views here.
@api_view(['GET'])
def category_list(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def services_by_category(request, category_id):
    services = Service.objects.filter(category_id=category_id)  # <-- remove created_by filter
    serializer = ServiceSerializer(services, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_services(request,category_id):
    user = request.user
    services = Service.objects.filter(category_id=category_id,created_by=user)
    serializer = ServiceSerializer(services, many=True)
    return Response(serializer.data)



# Admin CRUD for services
@api_view(['POST', 'PUT', 'DELETE', 'PATCH'])
@permission_classes([IsApprovedServiceAdmin])
@parser_classes([MultiPartParser, FormParser])
def service_crud(request, pk=None):

    if request.method == 'POST':
        serializer = ServiceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(created_by=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # 👇 shared fetch for PUT / PATCH / DELETE
    service = get_object_or_404(Service, id=pk)

    if request.method == 'PUT':
        serializer = ServiceSerializer(service, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'PATCH':
        serializer = ServiceSerializer(
            service,
            data=request.data,
            partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        service.delete()
        return Response({"message": "Deleted"}, status=status.HTTP_204_NO_CONTENT)
