from django.urls import path
from .views import AnswerFilterView

urlpatterns = [
    path("answer/filter/", AnswerFilterView.as_view(), name="filter-answer"),
]
