from django.shortcuts import render
from rest_framework.generics import RetrieveAPIView
from .models import Question
from .serializers import QuestionSerializer



from rest_framework import generics
from rest_framework.exceptions import NotFound
from .models import Category, Question
from .serializers import CategorySerializer, QuestionSerializer
from django.utils.dateparse import parse_date

class QuestionDetailView(RetrieveAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer


class QuestionFilterView(generics.ListAPIView):
    serializer_class = QuestionSerializer

    def get_queryset(self):
        queryset = Question.objects.all()
        created_at_date = self.request.query_params.get("created_at", None)
        category_name = self.request.query_params.get("category", None)

        if category_name:
            try:
                category = Category.objects.get(name=category_name)
                queryset = queryset.filter(category=category)
            except Category.DoesNotExist:
                raise NotFound(detail="Category not found")

        if created_at_date:
            try:
                created_at_date = parse_date(created_at_date)
                if created_at_date:
                    queryset = queryset.filter(created_at__date=created_at_date)
                    if not queryset.exists():
                        raise NotFound(detail="No records found for the provided date")
                else:
                    raise NotFound(detail="Invalid date format")
            except (ValueError, TypeError):
                raise NotFound(detail="Invalid date format")

        return queryset
