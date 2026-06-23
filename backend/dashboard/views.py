from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from inquiries.models import Inquiry


class DashboardView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        total = Inquiry.objects.count()

        pending = Inquiry.objects.filter(status="Pending").count()

        accepted = Inquiry.objects.filter(status="Accepted").count()

        completed = Inquiry.objects.filter(status="Completed").count()

        return Response({

            "total_inquiries": total,

            "pending": pending,

            "accepted": accepted,

            "completed": completed

        })