from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import VendorProfile
from .serializers import VendorProfileSerializer


class VendorProfileViewSet(viewsets.ModelViewSet):
    queryset = VendorProfile.objects.all()
    serializer_class = VendorProfileSerializer
    permission_classes = [IsAuthenticated]