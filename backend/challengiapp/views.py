
from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import Answer
from .serializers import AnswerSerializer
from rest_framework.generics import RetrieveAPIView
from .serializers import AnswerSerializer
from django.utils.dateparse import parse_date
from rest_framework.exceptions import NotFound


class AnswerDetailView(RetrieveAPIView):
    queryset = Answer.objects.all()
    serializer_class = AnswerSerializer


class AnswerCreateView(generics.CreateAPIView):
    queryset = Answer.objects.all()
    serializer_class = AnswerSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class AnswerFilterView(generics.ListAPIView):
    serializer_class = AnswerSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Answer.objects.all()
        user = self.request.user
        date_str = self.request.query_params.get("date", None)
        question_id_str = self.request.query_params.get("question", None)

        queryset = queryset.filter(user=user)

        if date_str:
            try:
                date = parse_date(date_str)
                if date:
                    queryset = queryset.filter(date__date=date)
                    if not queryset.exists():
                        raise NotFound(detail="No records found for the provided date")
                else:
                    raise NotFound(detail="Invalid date format")
            except (ValueError, TypeError):
                raise NotFound(detail="Invalid date format")
        if question_id_str:
            try:
                question_id = int(question_id_str)
                queryset = queryset.filter(question_id=question_id)
                if not queryset.exists():
                    raise NotFound(
                        detail="No records found for the provided question ID"
                    )
            except ValueError:
                raise NotFound(detail="Invalid question ID format")

        return queryset


