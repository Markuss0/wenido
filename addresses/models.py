from django.db import models
from accounts.models import User
from django.core.validators import RegexValidator

class Address(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    # reciver_full_name = models.CharField(max_length=120)
    # reciver_phone_number = models.CharField(max_length=11, validators=[
    #     RegexValidator('^09\d{9}$', message="Invalid phone number.")])
    # state = models.CharField(max_length=120)
    # city = models.CharField(max_length=120)
    # postal_address = models.TextField()
    place_name = models.CharField(max_length=120)
    latitude = models.FloatField(blank=True, null=True)
    longitude = models.FloatField(blank=True, null=True)
    postal_code = models.CharField(max_length=10, validators=[RegexValidator(
        '^[0-9]', message="Invalid postal code")],blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = 'Addresses'
        ordering = ('-created_at', )

    def __str__(self):
        return self.user.username
