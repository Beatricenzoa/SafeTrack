from django.db import models
from django.conf import settings
# Create your models here.
class Report(models.Model):

    REPORT_TYPES = [
        ("Hazard", "Potential Hazard"),
        ("Incident", "Actual Incident"),
    ]

    CATEGORIES = [
        ("Electrical", "Electrical"),
        ("Slips/Trips/Falls", "Slips/Trips/Falls"),
        ("Equipment/Machinery", "Equipment/Machinery"),
        ("Working at Height", "Working at Height"),
        ("Housekeeping", "Housekeeping"),
        ("Chemical Hazards", "Chemical Hazards"),
        ("Other", "Other"),
    ]

    PRIORITIES = [
        ("Low", "Low"),
        ("Medium", "Medium"),
        ("High", "High"),
    ]

    STATUSES = [
        ("Pending", "Pending"),
        ("In Progress", "In Progress"),
        ("Resolved", "Resolved"),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    location = models.CharField(max_length=255)

    report_type = models.CharField(
        max_length=20,
        choices=REPORT_TYPES
    )

    category = models.CharField(
        max_length=50,
        choices=CATEGORIES
    )

    priority = models.CharField(
        max_length=10,
        choices=PRIORITIES,
        default="Medium"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUSES,
        default="Pending"
    )

    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="reports"
    )

    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_reports"
    )

    date_reported = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
