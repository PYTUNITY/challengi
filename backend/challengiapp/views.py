from django.shortcuts import render
from rest_framework import generics
from .models import Category, Question
from .serializers import CategorySerializer, QuestionSerializer
from django.utils.dateparse import parse_date

class QuestionDetailView(request,id):
    def get(self, request, *args, **kwargs):
        question = Question.objects.get(id=id)
        serializer = QuestionSerializer(question)
        return Response(serializer.data)
    

