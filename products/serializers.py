from rest_framework import serializers

from .models import Product, Size
from profiles.models import FavoritesProducts
from addresses.serializers import AddressSerializer


class SizeSerializer(serializers.ModelSerializer):
    available = serializers.SerializerMethodField()

    class Meta:
        model = Size
        fields = '__all__'

    def get_available(self, obj):
        return obj.available


class ColorSerializer(serializers.ModelSerializer):
    available = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ('id', 'title', 'photo_main', 'slug', 'available')

    def get_available(self, obj):
        return obj.available


class ProductListSerializer(serializers.ModelSerializer):
    url = serializers.HyperlinkedIdentityField(
        view_name='product-detail',
        lookup_field='slug'
    )
    manager_data = serializers.SerializerMethodField()
    category = serializers.StringRelatedField(many=True, read_only=True)
    address = AddressSerializer()

    class Meta:
        model = Product
        fields = ('id', 'slug', 'url', 'title', 'description' ,'manager_data', 'category', 'address', 'photo_main', 'photo_1', 'photo_2', 'photo_3', 'photo_4')

    def get_manager_data(self, obj):
        return obj.user.manager_data


class CreateProductSerializer(serializers.ModelSerializer):
    url = serializers.HyperlinkedIdentityField(
        view_name='product-detail',
        lookup_field='slug'
    )

    class Meta:
        model = Product
        fields = ('id', 'slug', 'url', 'title', 'description' ,'category', 'address', 'photo_main', 'photo_1', 'photo_2', 'photo_3', 'photo_4')


class ProductDetailSerializer(serializers.ModelSerializer):
    is_favorite_product = serializers.SerializerMethodField()
    is_in_cart = serializers.SerializerMethodField()
    discount_percent = serializers.SerializerMethodField()
    available = serializers.SerializerMethodField()
    colors = ColorSerializer(many=True)
    sizes = SizeSerializer(many=True)
    default_size = serializers.SerializerMethodField()
    category = serializers.StringRelatedField(many=True, read_only=True)
    address = AddressSerializer()
    manager_data = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = '__all__'

    def get_default_size(self, obj):
        sizes = obj.sizes.available_sizes()
        if not sizes.exists():
            return
        return sizes.first().id
    
    def get_manager_data(self, obj):
        return obj.user.manager_data

    def get_available(self, obj):
        return obj.available

    def get_discount_percent(self, obj):
        return obj.discount_percent

    def get_is_favorite_product(self, obj):
        user = self.context.get('request').user
        if user.is_authenticated:
            return FavoritesProducts.objects.check_product(user, obj.id)
        return False

    def get_is_in_cart(self, obj):
        user = self.context.get('request').user
        if user.is_authenticated:
            return user.carts.get(ordered=False).items.filter(product=obj.id).exists()
        return False
