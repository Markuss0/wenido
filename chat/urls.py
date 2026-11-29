from django.urls import path

from . import views

urlpatterns = [
    path('', views.AllMessageListView.get_messages, name='Message-list'),
    path('newMessage/', views.NewMessageListView.get_Newmessages, name='newMessage-list'),
    path('save_new/', views.SaveNewMessage.as_view(), name='saveNewMessage'),
    path('read_message/', views.ReadMessage.as_view(), name='readMessage'),
    
    # path('deleteproduct/', views.OldProductDeleteView.as_view(), name='delete-oldproduct'),
    # path('updateproduct/', views.OldProductUpdateView.as_view(), name='update-oldproduct'),
    # path('myproducts/', views.MyProductListView.as_view(), name='myproduct-list'),
    # path('<slug>/', views.ProductDetailView.as_view(), name='product-detail'),
]
