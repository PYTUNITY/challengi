from django.urls import path

from .views import AnswerCreateView
from .views import AnswerDetailView
from .views import AnswerFilterView
from .views import QuestionDetailView
from .views import QuestionFilterView

urlpatterns = [
    path(
        "question/get/<int:pk>/", QuestionDetailView.as_view(), name="question_detail"
    ),
    path("answer/post/", AnswerCreateView.as_view(), name="answer-create"),
    path("question/filter/", QuestionFilterView.as_view(), name="filter-question"),
    path("answer/filter/", AnswerFilterView.as_view(), name="filter-answer"),
    path("answer/get/<int:pk>/", AnswerDetailView.as_view(), name="answer-detail"),
]
