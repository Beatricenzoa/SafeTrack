from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Report

class ReportSerializer(serializers.ModelSerializer):

    class Meta:
        model = Report
        fields = "__all__"

class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ["first_name","last_name","email", "username", "password"]

        extra_kwargs = {
            "password": {"write_only": True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user
