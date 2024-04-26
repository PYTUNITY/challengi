from rest_framework import generics, status
from .serializers import UserRegistrationSerializer, TokenObtainPairSerializer
from rest_framework.response import Response


class UserRegistrationView(generics.CreateAPIView):
    serializer_class = UserRegistrationSerializer


class TokenObtainPairView(generics.GenericAPIView):
    serializer_class = TokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.validated_data, status=status.HTTP_200_OK)
