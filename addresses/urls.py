from django.urls import path
from rest_framework import routers

from . import views

router = routers.DefaultRouter()
router.register('', views.AddressViewSet, basename='addresses')

urlpatterns = [
    # path('', views.AddressViewSet.as_view(), name='addresses')
]

urlpatterns += router.urls