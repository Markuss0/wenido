from django.db.models import query
from accounts.models import User
from rest_framework.generics import RetrieveAPIView, ListAPIView, ListCreateAPIView, GenericAPIView
from rest_framework.filters import SearchFilter
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.parsers import JSONParser
from rest_framework.response import Response
from .serializers import ProductListSerializer, ProductDetailSerializer,CreateProductSerializer
from .models import Product
from .pagination import ProductPagination
from .filters import ProductFilter
from rest_framework.permissions import IsAuthenticated
import datetime
from dateutil.relativedelta import relativedelta
import pytz
from addresses.models import Address
from category.models import Category
from accounts.serializers import UserViewSerializer
from addresses.serializers import AddressSerializer
utc=pytz.UTC

class ProductListView(ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductListSerializer
    pagination_class = ProductPagination
    filter_backends = (SearchFilter, DjangoFilterBackend)
    search_fields = ('title', 'description')
    filterset_class = ProductFilter

    def get_queryset(self):
        queryset = Product.objects.all()
        available = self.request.query_params.get('available', None)
        if available is not None and available == 'true':
            queryset = Product.objects.available_products()

        category = self.request.query_params.get('category', None)
        if category is not None:
            queryset = Product.objects.filter(category__slug=category)

        ordering = self.request.query_params.get('ordering', None)
        if ordering is not None and ordering == "max_price":
            queryset = queryset.order_by('-price')
        if ordering is not None and ordering == "min_price":
            queryset = queryset.order_by('price')
        if ordering is not None and ordering == "best_seller":
            queryset = queryset.order_by('-sale_count')
        return queryset

class OldProductListView(ListAPIView):

    queryset = Product.objects.all()
    serializer_class = ProductListSerializer
    def get_queryset(self):
        queryset = Product.objects.all()
        products = []
        for item in queryset:
            cur_time = datetime.datetime.now().date() - relativedelta(months=2);
            item_time = item.created_at
            if item_time.date() < cur_time:
                continue
            item.created_at = item_time.date()
            products.append(item)
        return products
    
class OldProductDeleteView(GenericAPIView):
    serializer_class = ProductListSerializer
    def post(self, request, *args, **kwargs):
        # serializer = self.get_serializer(data=request.data)
        # serializer.is_valid(raise_exception=True)
        # user = serializer.validated_data
        #print(JSONParser().parse(request) )
        oldproduct = JSONParser().parse(request)
        print(request)
        product = Product.objects.filter(id = oldproduct['id']).delete()
        # products = Product.objects.all()
        # serializer_class = serializers.UserSerializer
        return Response(oldproduct)

class OldProductUpdateView(GenericAPIView):
    serializer_class = ProductListSerializer
    def post(self, request, *args, **kwargs):
        newproduct = JSONParser().parse(request)
        product = Product.objects.get(id=newproduct['id'])
        address = Address.objects.get(id = newproduct['address'])
        product.category.clear();
        for cat in newproduct['category']:
            category = Category.objects.get(id = cat)
            product.category.add(category)
            product.save()
        product.title = newproduct['title']
        product.description = newproduct['description']
        product.address = address
        print(newproduct['photo_main'])
        print(newproduct['photo_1'])




        try:
            second = newproduct['photo_main'].split("media")[-1]
            product.photo_main = second
        except:
            pass
        try:
            second = newproduct['photo_1'].split("media")[-1]
            product.photo_1 = second
        except:
            pass
        try:
            second = newproduct['photo_2'].split("media")[-1]
            product.photo_2 = second
        except:
            pass
        try:
            second = newproduct['photo_3'].split("media")[-1]
            product.photo_3 = second
        except:
            pass
        try:
            second = newproduct['photo_4'].split("media")[-1]
            product.photo_4 = second
        except:
            pass

        # product.category = category
        product.save()
        
        return Response("success")

class ProductDetailView(RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDetailSerializer
    lookup_field = 'slug'


class MyProductListView(ListCreateAPIView):
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        print(self.request.user.id)
        return self.request.user.products.all()

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateProductSerializer
        return ProductListSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class UserProductsListView(ListCreateAPIView):

    def get_queryset(self):
        print("na dobrom sam mejstuu")
        user = User.objects.get(id=self.kwargs['pk'])
        products = user.products.all()
        return products
    def get_serializer_class(self):
        return ProductListSerializer

class UserDataView(ListCreateAPIView):

    def get_queryset(self):
        queryset = []
        print("na dobrom sam mejstuu")
        user = User.objects.get(id=self.kwargs['pk'])
        queryset.append(user)
        print(user)
        return queryset

    def get_serializer_class(self):
        return UserViewSerializer

class UserAddressView(ListCreateAPIView):

    def get_queryset(self):
        print("na dobrom sam mejstuu")
        user_one = User.objects.get(id=self.kwargs['pk'])
        address = Address.objects.all().filter(user=user_one)
        return address

    def get_serializer_class(self):
        return AddressSerializer