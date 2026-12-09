from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Report


class ReportSerializer(serializers.ModelSerializer):
    reporter_name = serializers.CharField(
        source="reporter.get_full_name",
        read_only=True
    )
    assigned_to_name = serializers.CharField(
        source="assigned_to.get_full_name",
        read_only=True
    )

    class Meta:
        model = Report
        fields = "__all__"
        read_only_fields = ["reporter"]


class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["first_name", "last_name", "email", "username", "password"]

        extra_kwargs = {
            "password": {"write_only": True}
        }

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user