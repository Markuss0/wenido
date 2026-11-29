from django.contrib import admin

from .models import FavoritesProducts
from addresses.models import Address


@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):
    date_hierarchy = 'created_at'
    list_display = ('id', 'user', 'place_name', 'postal_code', 'created_at')
    list_display_links = ('id', 'user')
    list_per_page = 25
    search_fields = (
        'user__email',
        'place_name', 'postal_code'
    )
    readonly_fields = ('place_name', 'postal_code')

    def address(self, obj):
        return f" {obj.place_name}, {obj.postal_address}"


@admin.register(FavoritesProducts)
class FavoritesProductsAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'products_count')
    list_display_links = ('id', 'user')
    list_filter = ('products__title',)
    list_per_page = 25
    search_fields = (
        'user__phone_number', 'user__email', 'products__title'
    )
