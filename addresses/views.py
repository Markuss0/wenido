from .models import Address
from rest_framework.viewsets import ModelViewSet
from .serializers import AddressSerializer
from rest_framework.permissions import IsAuthenticated


class AddressViewSet(ModelViewSet):
    serializer_class = AddressSerializer
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        # if(Address.objects.all().filter(user=self.request.user).count() > 0):
            return Address.objects.all().filter(user=self.request.user)
        # else:
            # return Address.objects.all()

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
