from django.urls import path
from .views import AnswerDetailView

urlpatterns = [
    path("answer/get/<int:pk>/", AnswerDetailView.as_view(), name="answer-detail"),
]
