from rest_framework import serializers
from .models import Wrestler


class WrestlerSerializer(serializers.ModelSerializer):

    brand_name = serializers.CharField(
        source="brand.name",
        read_only=True
    )

    class Meta:
        model = Wrestler

        fields = "__all__"