from django.urls import path
from .views import AnswerCreateView

urlpatterns = [
    path("answer/post/", AnswerCreateView.as_view(), name="answer-create"),
]
