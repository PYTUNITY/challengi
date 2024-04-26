from django.urls import path
from .views import UserRegistrationView, TokenObtainPairView

urlpatterns = [
    path("register/", UserRegistrationView.as_view(), name="register"),
    path("login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
]
