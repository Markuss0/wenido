from django.shortcuts import render
from rest_framework.generics import RetrieveAPIView, ListCreateAPIView
from .models import Category
from .serializers import CategorySerializer


# Create your views here.
class CategoryListView(ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
