from django.db import models
from django.conf import settings


class VendorProfile(models.Model):

    CATEGORY_CHOICES = [
        ("Photographer", "Photographer"),
        ("DJ", "DJ"),
        ("Decorator", "Decorator"),
        ("Wedding Planner", "Wedding Planner"),
        ("Caterer", "Caterer"),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    vendor_name = models.CharField(max_length=100)

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES
    )

    phone = models.CharField(max_length=15)

    city = models.CharField(max_length=100)

    description = models.TextField()

    def __str__(self):
        return self.vendor_name