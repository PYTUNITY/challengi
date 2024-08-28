from django.urls import path
from .views import AnswerFilterView

urlpatterns = [
   

from .views import QuestionDetailView
from .views import QuestionFilterView
urlpatterns = [
    path(
        "question/get/<int:pk>/", QuestionDetailView.as_view(), name="question_detail")

    path("question/filter/", QuestionFilterView.as_view(), name="filter-question"),
   path("answer/filter/", AnswerFilterView.as_view(), name="filter-answer"),

]
