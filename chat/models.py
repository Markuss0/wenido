from django.db import models
from products.models import Product
# Create your models here.
class Chat(models.Model):
    product_id = models.IntegerField(default= 0)
    chat_detail = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    sender_id = models.IntegerField(default= 0)
    receiver_id = models.IntegerField(default= 0)
    is_new = models.BooleanField(default= True)
    class Meta:
        ordering = ('-created_at',)

    def __str__(self):
        return str(self.product_id)

    def save(self, *args, **kwargs):
        super(Chat, self).save(*args, **kwargs)
