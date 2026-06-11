"""Serializers for user accounts and authentication."""

from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import User


class UserSerializer(serializers.ModelSerializer):
    """Public representation of a user."""

    class Meta:
        model = User
        fields = ["id", "name", "email", "created_at"]
        read_only_fields = fields


class SignupSerializer(serializers.ModelSerializer):
    """Validates registration input and creates a user with a hashed password."""

    password = serializers.CharField(
        write_only=True, validators=[validate_password], style={"input_type": "password"}
    )

    class Meta:
        model = User
        fields = ["name", "email", "password"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class LoginSerializer(TokenObtainPairSerializer):
    """Token pair serializer that also includes the user in the response."""

    def validate(self, attrs):
        data = super().validate(attrs)
        return {
            "user": UserSerializer(self.user).data,
            "tokens": {"access": data["access"], "refresh": data["refresh"]},
        }
