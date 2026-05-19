from django.db import models


class Brand(models.Model):
    ALIGNMENT_CHOICES = [
        ("FACE", "Face"),
        ("HEEL", "Heel"),
        ("TWEENER", "Tweener"),
    ]

    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    weekly_show_name = models.CharField(max_length=100)

    color_theme = models.CharField(max_length=20, default="#ff0000")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name