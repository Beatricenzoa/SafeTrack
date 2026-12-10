from django.contrib.auth import login, logout, authenticate, get_user_model
from django.views.decorators.csrf import ensure_csrf_cookie
from rest_framework import status
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Report
from .serializers import RegisterSerializer, ReportSerializer
from django.middleware.csrf import get_token


def is_safety_officer(user):
    return user.is_superuser or user.groups.filter(name="Safety Officer").exists()


# Create your views here.
@api_view(["POST"])
def register_user(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Account created successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(["POST"])
def login_user(request):
    username = request.data.get("username")
    password = request.data.get("password")
    user = authenticate(username=username, password=password)
    if user is not None:
        login(request, user)
        return Response(
            {"message": "Login successful"},
            status=status.HTTP_200_OK
        )
    else:
        return Response(
            {"error": "Invalid username or password"},
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(["POST"])
def logout_user(request):
    logout(request)

    return Response(
        {"message": "Logout successful"},
        status=status.HTTP_200_OK
    )


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def report_list(request):
    if request.method == "GET":
        if is_safety_officer(request.user):
            reports = Report.objects.all()
        else:
            reports = Report.objects.filter(reporter=request.user)
        serializer = ReportSerializer(reports, many=True)
        return Response(serializer.data)

    elif request.method == "POST":
        serializer = ReportSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(reporter=request.user, assigned_to=None)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
    return Response(
        {"error": "Method not allowed"},
        status=status.HTTP_405_METHOD_NOT_ALLOWED
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_reports(request):
    reports = Report.objects.filter(reporter=request.user)
    serializer = ReportSerializer(reports, many=True)

    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def assigned_reports(request):
    reports = Report.objects.filter(assigned_to=request.user)

    serializer = ReportSerializer(reports, many=True)

    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def employee_list(request):
    if not is_safety_officer(request.user):
        return Response(
            {"error": "You are not authorized to view employees"},
            status=status.HTTP_403_FORBIDDEN
        )

    User = get_user_model()

    employees = User.objects.filter(
        is_active=True
    ).exclude(
        is_superuser=True
    ).exclude(
        groups__name="Safety Officer"
    ).distinct()

    employee_data = [
        {
            "id": employee.id,
            "first_name": employee.first_name,
            "last_name": employee.last_name,
            "username": employee.username
        }
        for employee in employees
    ]

    return Response(employee_data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def report_detail(request, pk):
    try:
        if is_safety_officer(request.user):
            report = Report.objects.get(pk=pk)
        else:
            report = Report.objects.get(pk=pk)

            if (
                    report.reporter != request.user
                    and report.assigned_to != request.user
            ):
                return Response(
                    {"error": "You are not authorized to view this report"},
                    status=status.HTTP_403_FORBIDDEN
                )

    except Report.DoesNotExist:
        return Response(
            {"error": "Report not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = ReportSerializer(report)
    return Response(serializer.data)


@api_view(["PUT", "PATCH"])
@permission_classes([IsAuthenticated])
def update_report(request, pk):
    try:
        report = Report.objects.get(pk=pk)
    except Report.DoesNotExist:
        return Response(
            {"error": "Report not found"},
            status=status.HTTP_404_NOT_FOUND
        )
    if not is_safety_officer(request.user) and report.assigned_to != request.user:
        return Response(
            {"error": "You are not authorized to update this report"},
            status=status.HTTP_403_FORBIDDEN
        )
    if not is_safety_officer(request.user):
        if set(request.data.keys()) - {"status"}:
            return Response(
                {"error": "You can only update the report status"},
                status=status.HTTP_403_FORBIDDEN
            )

    serializer = ReportSerializer(
        report,
        data=request.data,
        partial=True
    )

    if "assigned_to" in request.data:
        assigned_to = request.data.get("assigned_to")

        if assigned_to and str(assigned_to) == str(report.reporter.id):
            return Response(
                {"error": "A report cannot be assigned to its reporter."},
                status=status.HTTP_400_BAD_REQUEST
            )

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_report(request, pk):
    if not is_safety_officer(request.user):
        return Response(
            {"error": "You are not authorized to delete reports"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        report = Report.objects.get(pk=pk)
    except Report.DoesNotExist:
        return Response(
            {"error": "Report not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    report.delete()

    return Response(
        {"message": "Report deleted successfully"},
        status=status.HTTP_200_OK
    )



@ensure_csrf_cookie
@api_view(["GET"])
def csrf_token(request):
    token = get_token(request)

    return Response({
        "message": "CSRF cookie set",
        "csrfToken": token
    })


@api_view(["GET", "PATCH"])
@permission_classes([IsAuthenticated])
def current_user(request):
    user = request.user

    if request.method == "PATCH":

        first_name = request.data.get("first_name", user.first_name)
        last_name = request.data.get("last_name", user.last_name)
        email = request.data.get("email", user.email)

        # Validate email
        try:
            validate_email(email)
        except ValidationError:
            return Response(
                {"error": "Please enter a valid email address."},
                status=400
            )

        # Check for duplicate email
        if user.__class__.objects.filter(email__iexact=email).exclude(
                id=user.id
        ).exists():
            return Response(
                {"error": "This email address is already in use."},
                status=400
            )

        user.first_name = first_name.strip()
        user.last_name = last_name.strip()
        user.email = email.strip()

        user.save()

    return Response({
        "id": user.id,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "username": user.username,
        "email": user.email,
        "is_safety_officer": is_safety_officer(user),
    })
