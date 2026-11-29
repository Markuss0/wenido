from django.shortcuts import render
from rest_framework.generics import RetrieveAPIView, ListAPIView, ListCreateAPIView, GenericAPIView
from rest_framework.filters import SearchFilter
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.parsers import JSONParser
from rest_framework.response import Response
from .serializers import ChatListSerializer
from .models import Chat
from products.models import Product
from django.contrib.auth import get_user_model
from django.http.response import JsonResponse

from accounts.models import User
from operator import itemgetter
# User = get_user_model()
# Create your views here.

class AllMessageListView(ListAPIView):
    serializer_class = ChatListSerializer
    queryset = Chat.objects.all()
    def get_messages(request, *args, **kwargs):
        # serializer = self.get_serializer(data=request.data)
        # serializer.is_valid(raise_exception=True)
        # user = serializer.validated_data
        #print(JSONParser().parse(request) )
        user = request.user
        messages = Chat.objects.filter(receiver_id = user.id)
        message_list = []
        # users = User.objects.all()
        user_list = []
        for message in messages:
            temp_message = {}
            temp_user = {}
            temp_message['id'] = message.id
            temp_message['product_id'] = message.product_id
            temp_message['chat_detail'] = message.chat_detail
            temp_message['created_at'] = message.created_at
            temp_message['is_new'] = message.is_new
            temp_message['is_send'] = False
            if Product.objects.filter(id = message.product_id).count() == 0:
                continue
            product = Product.objects.get(id=message.product_id)
            temp_message['product_title'] = product.title
            temp_message['product_slug'] = product.slug
            user1 = User.objects.get(id = message.sender_id)
            first_name = "First"
            last_name = "Last"
            if user1.first_name != None:
                first_name = user1.first_name
            if user1.last_name != None:
                last_name = user1.last_name
            is_active = False
            if user1.is_active != None:
                is_active= user1.is_active
            temp_message['is_active'] = is_active
            temp_message['user_name'] = first_name + ' ' + last_name
            temp_message['user_id'] = user1.id
            
            temp_user['user_name'] = first_name + ' ' + last_name
            temp_user['user_id'] = user1.id
            temp_user['is_active'] = is_active
            temp_user['product_id'] = message.product_id
            temp_user['product_title'] = product.title
            temp_user['product_slug'] = product.slug
            temp_message['photo'] = "http://localhost:8000/media/" + str(product.photo_main)

            message_list.append(temp_message)
            flg = False
            for item in user_list:
                if temp_user['user_id'] == item['user_id'] and temp_user['product_id'] == item['product_id']:
                    if 'new_message' in item and message.is_new == True:
                        item['new_message'] += 1
                    flg = True
            if flg == False:
                if message.is_new == True:
                    temp_user['new_message'] = 1
                else:
                    temp_user['new_message'] = 0
                user_list.append(temp_user)
        messages = Chat.objects.filter(sender_id = user.id)
        for message in messages:
            
            temp_message = {}
            temp_user = {}
            
            temp_message['id'] = message.id
            temp_message['product_id'] = message.product_id
            temp_message['chat_detail'] = message.chat_detail
            temp_message['created_at'] = message.created_at
            temp_message['is_new'] = message.is_new
            if Product.objects.filter(id = message.product_id).count() == 0:
                continue
            product = Product.objects.get(id=message.product_id)
            temp_message['product_slug'] = product.slug
            temp_message['product_title'] = product.title
            temp_message['is_send'] = True
            user1 = User.objects.get(id = message.receiver_id)
            first_name = "First"
            last_name = "Last"
            if user1.first_name != None:
                first_name = user1.first_name
            if user1.last_name != None:
                last_name = user1.last_name
            is_active = False
            if user1.is_active != None:
                is_active= user1.is_active
            temp_message['is_active'] = is_active
            temp_message['user_name'] = first_name + ' ' + last_name
            temp_message['user_id'] = user1.id
            temp_message['photo'] = "http://localhost:8000/media/" + str(product.photo_main)
            
            temp_user['user_name'] = first_name + ' ' + last_name
            temp_user['user_id'] = user1.id
            temp_user['is_active'] = is_active
            temp_user['product_id'] = message.product_id
            temp_user['product_title'] = product.title
            temp_user['product_slug'] = product.slug
            temp_user['new_message'] = 0
            message_list.append(temp_message)
            flg = False
            for item in user_list:
                if temp_user['user_id'] == item['user_id'] and temp_user['product_id'] == item['product_id']:
                    flg = True
            if flg == False:
                user_list.append(temp_user)
                
        message_list = sorted(message_list, key = itemgetter('created_at'))
        result = {'user_list': user_list, 'message_list': message_list}
        return JsonResponse(result, safe=False)

class NewMessageListView(ListAPIView):
    serializer_class = ChatListSerializer
    queryset = Chat.objects.all()
    def get_Newmessages(request, *args, **kwargs):
        user = request.user
        messages = Chat.objects.filter(receiver_id = user.id, is_new = True)
        message_list = []
        for message in messages:
            temp_message = {}
            temp_message['id'] = message.id
            temp_message['product_id'] = message.product_id
            temp_message['chat_detail'] = message.chat_detail
            temp_message['created_at'] = message.created_at
            temp_message['is_new'] = message.is_new
            product = Product.objects.get(id=message.product_id)
            temp_message['product_title'] = product.title
            temp_message['product_slug'] = product.slug
            user1 = User.objects.get(id = message.sender_id)
            first_name = "First"
            last_name = "Last"
            if user1.first_name != None:
                first_name = user1.first_name
            if user1.last_name != None:
                last_name = user1.last_name
            is_active = False
            if user1.is_active != None:
                is_active= user1.is_active
            temp_message['is_active'] = is_active
            temp_message['user_name'] = first_name + ' ' + last_name
            temp_message['user_id'] = user1.id
            temp_message['user_email'] = user1.email
            temp_message['photo'] = "http://localhost:8000/media/" +  str(product.photo_main)

            message_list.append(temp_message)
                
        message_list = sorted(message_list, key = itemgetter('created_at'))
        print(message_list)
        return JsonResponse(message_list, safe=False)

class SaveNewMessage(GenericAPIView):
    serializer_class = ChatListSerializer
    
    def post(self, request, *args, **kwargs):
        newMessage = JSONParser().parse(request)
        msg = Chat(product_id = newMessage['product_id'], created_at = newMessage['created_at'], chat_detail = newMessage['chat_detail'], sender_id = newMessage['sender_id'], receiver_id = newMessage['receiver_id'], is_new = newMessage['is_new'])
        message_count = Chat.objects.filter(product_id = newMessage['product_id'] , sender_id = newMessage['sender_id'], receiver_id = newMessage['receiver_id'], chat_detail = newMessage['chat_detail']).count()
        print(message_count)
        if 'new_message' in newMessage and message_count == 0:
            msg.save()
        elif 'new_message' not in newMessage:
            msg.save()
        return Response(newMessage);
    
class ReadMessage(GenericAPIView):
    serializer_class = ChatListSerializer
    
    def post(self, request, *args, **kwargs):
        req = JSONParser().parse(request)
        messages = Chat.objects.filter(receiver_id = req['receiver_id'], sender_id = req['sender_id'])
        for message in messages:
            message.is_new = False
            message.save()
        return Response("Success");