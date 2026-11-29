from django.db import models
from django.contrib.auth.models import BaseUserManager, AbstractBaseUser
from django.core.validators import RegexValidator
from django.dispatch import receiver
from django_rest_passwordreset.signals import reset_password_token_created

from django.core.mail import send_mail

from .validators import validate_national_code



class UserMananger(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Users must have an email")

        user = self.model(
            # phone_number=phone_number,
            email=email,
            **extra_fields
        )
        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password):
        user = self.create_user(
            password=password,
            email=email
        )
        user.is_admin = True
        user.save(using=self._db)

        return user


class User(AbstractBaseUser):
    email = models.EmailField(
        verbose_name="email address", max_length=50, unique=True, null=True, blank=True)

    phone_number = models.CharField(max_length=25, unique=True, null=True)
    first_name = models.CharField(max_length=50, null=True, blank=True)
    last_name = models.CharField(max_length=50, null=True, blank=True)
    national_code = models.CharField(
        validators=[validate_national_code], blank=True, null=True, max_length=10)
    is_active = models.BooleanField(default=True)
    is_admin = models.BooleanField(default=False)
    date_joined = models.DateTimeField(auto_now_add=True)

    objects = UserMananger()

    USERNAME_FIELD = 'email'

    class Meta:
        ordering = ('-date_joined', )

    def __str__(self):
        # return self.phone_number
        return self.email

    def has_perm(self, perm, obj=None):
        return True

    def has_module_perms(self, app_label):
        return True

    @property
    def is_staff(self):
        return self.is_admin

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"

    @property
    def username(self):
        return self.email
    
    @property
    def manager_data(self):
        return {
            'fullname':self.full_name,
            'id':self.id,
            'email':self.username,
            'phone_number':self.phone_number
        }



# Use the configured mail backend (console in local development).
@receiver(reset_password_token_created)
def password_reset_token_created(sender, instance, reset_password_token, *args, **kwargs):
    from django.conf import settings
    body = ('Use this link: http://localhost:3000/reset-password/'
            + reset_password_token.key + ' to reset your password.')
    send_mail('Reset password', body, settings.DEFAULT_FROM_EMAIL,
              [reset_password_token.user.email], fail_silently=False)
