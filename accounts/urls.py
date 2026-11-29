from django.urls import path

from . import views

urlpatterns = [
    path('register/', views.RegisterView.as_view(), name='register'),
    path('sendVerificationEmail/', views.SendVerificationEmailView.as_view(), name='send-verification-email'),
    path('login/', views.LoginView.as_view(), name='login'),
    path('logout/', views.LogoutView.as_view(), name='logout'),
    path('change-password/', views.ChangePasswordView.as_view(),
         name='change-password'),
    path('request-reset-email/', views.RequestPasswordResetEmail.as_view(), name='request-reset-email'),
    path('allusers/', views.AllUsersView.as_view(), name='allusers'),
    path('deleteuser/', views.DeleteUserView.as_view(), name='deleteuser'),
]
