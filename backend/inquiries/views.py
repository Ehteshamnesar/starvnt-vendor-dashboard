from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from .models import Inquiry
from .serializers import InquirySerializer


class InquiryViewSet(viewsets.ModelViewSet):

    queryset = Inquiry.objects.all()

    serializer_class = InquirySerializer

    permission_classes = [IsAuthenticated]


@api_view(["GET"])
# @permission_classes([IsAuthenticated])
def dashboard_stats(request):

    total = Inquiry.objects.count()

    pending = Inquiry.objects.filter(
        status="Pending"
    ).count()

    accepted = Inquiry.objects.filter(
        status="Accepted"
    ).count()

    completed = Inquiry.objects.filter(
        status="Completed"
    ).count()

    return Response({

        "total_inquiries": total,

        "pending": pending,

        "accepted": accepted,

        "completed": completed

    })