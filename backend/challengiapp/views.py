from django.shortcuts import render
from rest_framework.generics import RetrieveAPIView
from .models import Question
from .serializers import QuestionSerializer


class QuestionDetailView(RetrieveAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer
