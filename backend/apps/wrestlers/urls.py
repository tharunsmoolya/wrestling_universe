from rest_framework.routers import DefaultRouter
from .views import WrestlerViewSet

router = DefaultRouter()

router.register(r"wrestlers", WrestlerViewSet)

urlpatterns = router.urls