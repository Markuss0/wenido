from django.db import models
from django.contrib.auth import get_user_model
from django.db.models.signals import post_save
from django.dispatch import receiver
from products.models import Product

User = get_user_model()



class FavoritesProductsManager(models.Manager):
    def check_product(self, user, product_id):
        if user.is_authenticated:
            return user.favorite_products.products.filter(id=product_id).exists()


class FavoritesProducts(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name='favorite_products')
    products = models.ManyToManyField(
        Product, related_name='products', blank=True)

    objects = FavoritesProductsManager()

    class Meta:
        verbose_name_plural = 'Favorites Products'

    def __str__(self):
        return self.user.username

    @property
    def products_count(self):
        return self.products.all().count()

# Each user should be have favorite products
# When user registered create favorite products model with this user


@receiver(post_save, sender=User)
def create_fvorite_products(sender, instance, created, **kwargs):
    if created:
        FavoritesProducts.objects.create(user=instance)


@receiver(post_save, sender=User)
def save_fvorite_products(sender, instance, **kwargs):
    instance.favorite_products.save()
