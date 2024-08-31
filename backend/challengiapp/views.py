from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import RetrieveAPIView
from rest_framework.exceptions import NotFound
from django.utils.dateparse import parse_date

from .models import Answer, Question, Category
from .serializers import AnswerSerializer, QuestionSerializer

# Filter questions by creation date and category
class QuestionFilterView(generics.ListAPIView):
    serializer_class = QuestionSerializer

    def get_queryset(self):
        queryset = Question.objects.all()
        created_at_date = self.request.query_params.get("created_at", None)
        category_name = self.request.query_params.get("category", None)

        # Filter by category name if provided
        if category_name:
            try:
                category = Category.objects.get(name=category_name)
                queryset = queryset.filter(category=category)
            except Category.DoesNotExist:
                raise NotFound(detail="Category not found")

        # Filter by creation date if provided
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


# Retrieve a specific answer by its ID
class AnswerDetailView(RetrieveAPIView):
    queryset = Answer.objects.all()
    serializer_class = AnswerSerializer


# Retrieve a specific question by its ID
class QuestionDetailView(RetrieveAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer


# Create a new answer
class AnswerCreateView(generics.CreateAPIView):
    queryset = Answer.objects.all()
    serializer_class = AnswerSerializer

    def perform_create(self, serializer):
        # Automatically associate the answer with the currently authenticated user
        serializer.save(user=self.request.user)


# Filter answers by date
class AnswerFilterView(generics.ListAPIView):
    serializer_class = AnswerSerializer

    def get_queryset(self):
        queryset = Answer.objects.all()
        user = self.request.user
        date_str = self.request.query_params.get("date", None)
        question_id_str = self.request.query_params.get("question", None)

        # Filter answers by the currently authenticated user
        queryset = queryset.filter(user=user)

        # Filter by date if provided
        if date_str:
            try:
                date = parse_date(date_str)
                if date:
                    queryset = queryset.filter(date__date=date)
                    if not queryset.exists():
                        raise NotFound(detail="No records found for the provided date.")
                else:
                    raise NotFound(detail="Invalid date format.")
            except (ValueError, TypeError):
                raise NotFound(detail="Invalid date format.")

        # Filter by question ID if provided
        if question_id_str:
            try:
                question_id = int(question_id_str)
                queryset = queryset.filter(question_id=question_id)
                if not queryset.exists():
                    raise NotFound(
                        detail="No records found for the provided question ID."
                    )
            except ValueError:
                raise NotFound(detail="Invalid question ID format.")

        return queryset
