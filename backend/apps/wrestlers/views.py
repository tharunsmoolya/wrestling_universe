from rest_framework import viewsets
from .models import Wrestler
from .serializers import WrestlerSerializer


class WrestlerViewSet(viewsets.ModelViewSet):

    queryset = Wrestler.objects.all().order_by("-created_at")

    serializer_class = WrestlerSerializer