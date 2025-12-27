from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User           
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password]
    )

    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'email',
            'password',
            'phone',
            'is_service_admin'
        )

    def create(self, validated_data):
        user = User.objects.create(
            username=validated_data['username'],
            email=validated_data['email'],
            phone=validated_data.get('phone'),
            is_service_admin=validated_data.get('is_service_admin', False),
            is_admin_approved=False  
        )
        user.set_password(validated_data['password'])
        user.save()
        return user


    def create(self, validated_data):
        user = User.objects.create(
            username=validated_data['username'],
            email=validated_data['email'],
            is_service_admin=validated_data.get('is_service_admin', False)
        )
        user.set_password(validated_data['password'])
        user.save()
        return user

class UserSerializer(serializers.ModelSerializer):
    profile_pic = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = User
        fields = ('id','username','email','is_service_admin','is_admin_approved','phone','profile_pic')

    def update(self, instance, validated_data):
        profile_pic = validated_data.pop('profile_pic', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if profile_pic:
            instance.profile_pic = profile_pic
        instance.save()
        return instance
    



