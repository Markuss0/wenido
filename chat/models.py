from django.db import models
from django.contrib.auth.models import User
from products.models import Product

class Chat(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    chat_detail = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_chats')
    receivers = models.ManyToManyField(User, related_name='received_chats')
    is_new = models.BooleanField(default=True)

    class Meta:
        ordering = ('-created_at',)

    def __str__(self):
        return f"Chat for Product {self.product.id} by {self.sender.username}"