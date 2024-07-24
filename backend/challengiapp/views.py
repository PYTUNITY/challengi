from django.shortcuts import render
from rest_framework import generics
from .models import Category, Question
from .serializers import CategorySerializer, QuestionSerializer
from django.utils.dateparse import parse_date

# Create your views here.
class CategoryCreateView(generics.CreateAPIView):
    queryset = Category.objects.all()  
    serializer_class = CategorySerializer

class QuestionListCreateView(generics.CreateAPIView):
    queryset = Question.objects.all()  
    serializer_class = QuestionSerializer

class QuestionFilterView(generics.ListAPIView):
    serializer_class = QuestionSerializer

    def get_queryset(self):
        queryset = Question.objects.all()
        created_at_date = self.request.query_params.get('created_at', None)
        category_name = self.request.query_params.get('category', None)

        if category_name:
            try:
                category = Category.objects.get(name=category_name)
                queryset = queryset.filter(category=category)
            except Category.DoesNotExist:
                queryset = queryset.none()

        if created_at_date:
            try:
                created_at_date = parse_date(created_at_date)
                if created_at_date:
                    queryset = queryset.filter(created_at__date=created_at_date)
            except ValueError:
                pass

        return queryset