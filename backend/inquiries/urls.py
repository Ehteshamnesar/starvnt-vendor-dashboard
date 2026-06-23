from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    InquiryViewSet,
    dashboard_stats
)

router = DefaultRouter()

router.register(
    "inquiries",
    InquiryViewSet
)

urlpatterns = [

    path(
        "dashboard/",
        dashboard_stats
    ),

    path(
        "",
        include(router.urls)
    ),

]