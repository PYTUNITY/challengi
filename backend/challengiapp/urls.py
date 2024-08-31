from django.urls import path

from .views import (
    AnswerCreateView,
    AnswerDetailView,
    AnswerFilterView,
    QuestionDetailView,
    QuestionFilterView,
)

urlpatterns = [
    path("question/filter/", QuestionFilterView.as_view(), name="filter-question"),
    path(
        "question/get/<int:pk>/", QuestionDetailView.as_view(), name="question_detail"
    ),
    path("answer/post/", AnswerCreateView.as_view(), name="answer-create"),
    path("answer/filter/", AnswerFilterView.as_view(), name="filter-answer"),
    path("answer/get/<int:pk>/", AnswerDetailView.as_view(), name="answer-detail"),
]
