from django.shortcuts import render

# Create your views here.
from django.shortcuts import render
from rest_framework.generics import RetrieveAPIView
from .models import Answer
from .serializers import AnswerSerializer


class AnswerDetailView(RetrieveAPIView):
    queryset = Answer.objects.all()
    serializer_class = AnswerSerializer
