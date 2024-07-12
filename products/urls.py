from django.urls import path

from . import views

urlpatterns = [
    path('', views.ProductListView.as_view(), name='product-list'),
    path('oldproduct/', views.OldProductListView.as_view(), name='oldproduct-list'),
    path('deleteproduct/', views.OldProductDeleteView.as_view(), name='delete-oldproduct'),
    path('updateproduct/', views.OldProductUpdateView.as_view(), name='update-oldproduct'),
    path('myproducts/', views.MyProductListView.as_view(), name='myproduct-list'),
    path('userproducts/<int:pk>',views.UserProductsListView.as_view(), name='userproduct-list'),
    path('userdata/<int:pk>',views.UserDataView.as_view(), name='userdata-view'),
    path('useraddress/<int:pk>',views.UserAddressView.as_view(), name='useraddress-view'),

    
    path('<slug>/', views.ProductDetailView.as_view(), name='product-detail'),
    
]
