from django.contrib import admin
from .models import Chat
# Register your models here.
@admin.register(Chat)
class ChatAdmin(admin.ModelAdmin):
    list_display = ['id','product_id', 'chat_detail', 'sender_id', 'receiver_id', 'is_new', 'created_at']
    list_display_links = ('id', 'product_id')
    list_per_page = 25
    search_fields = (  'product_id', 'created_at', 'sender_id', 'receiver_id')