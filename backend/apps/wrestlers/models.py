from django.db import models
from apps.universe.models import Brand


class Wrestler(models.Model):

    ALIGNMENT_CHOICES = [
        ("FACE", "Face"),
        ("HEEL", "Heel"),
        ("TWEENER", "Tweener"),
    ]

    GENDER_CHOICES = [
        ("MALE", "Male"),
        ("FEMALE", "Female"),
        ("OTHER", "Other"),
    ]

    # Identity
    ring_name = models.CharField(max_length=100, unique=True)
    real_name = models.CharField(max_length=100, blank=True)

    nickname = models.CharField(max_length=100, blank=True)

    age = models.PositiveIntegerField(default=25)

    gender = models.CharField(
        max_length=20,
        choices=GENDER_CHOICES,
        default="MALE"
    )

    alignment = models.CharField(
        max_length=20,
        choices=ALIGNMENT_CHOICES,
        default="FACE"
    )

    # Brand
    brand = models.ForeignKey(
        Brand,
        on_delete=models.SET_NULL,
        null=True,
        related_name="wrestlers"
    )

    # Skills
    mic_skill = models.PositiveIntegerField(default=50)
    in_ring_skill = models.PositiveIntegerField(default=50)
    charisma = models.PositiveIntegerField(default=50)
    stamina = models.PositiveIntegerField(default=50)
    technical_skill = models.PositiveIntegerField(default=50)
    hardcore_skill = models.PositiveIntegerField(default=50)
    aerial_skill = models.PositiveIntegerField(default=50)

    # Popularity
    popularity = models.PositiveIntegerField(default=50)

    # Status
    morale = models.PositiveIntegerField(default=50)

    injured = models.BooleanField(default=False)

    injury_days_remaining = models.PositiveIntegerField(default=0)

    active = models.BooleanField(default=True)

    retired = models.BooleanField(default=False)

    # Business
    salary = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=1000
    )

    contract_end_date = models.DateField(null=True, blank=True)

    merchandise_sales = models.PositiveIntegerField(default=0)

    # Record
    wins = models.PositiveIntegerField(default=0)
    losses = models.PositiveIntegerField(default=0)

    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.ring_name