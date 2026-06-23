from django.contrib import admin
from .models import VendorProfile


@admin.register(VendorProfile)
class VendorProfileAdmin(admin.ModelAdmin):
    list_display = (
        "vendor_name",
        "category",
        "city",
        "phone",
    )

    search_fields = (
        "vendor_name",
        "city",
        "category",
    )

    list_filter = (
        "category",
        "city",
    )