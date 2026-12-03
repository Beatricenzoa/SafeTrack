from django.contrib import admin
from .models import Report


admin.site.site_header = "SafeTrack Administration"
admin.site.site_title = "SafeTrack Admin"
admin.site.index_title = "Welcome to SafeTrack"

# Register your models here.
@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "report_type",
        "category",
        "priority",
        "status",
        "reporter",
        "assigned_to",
        "date_reported",
    )

    list_filter = (
        "report_type",
        "category",
        "priority",
        "status",
    )

    search_fields = (
        "title",
        "description",
        "location",
    )

    ordering = ("-date_reported",)