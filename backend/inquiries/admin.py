from django.contrib import admin
from .models import Inquiry


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):

    list_display = (
        "customer_name",
        "event_type",
        "event_date",
        "budget",
        "status",
    )

    list_filter = (
        "status",
        "event_type",
    )

    search_fields = (
        "customer_name",
        "email",
    )