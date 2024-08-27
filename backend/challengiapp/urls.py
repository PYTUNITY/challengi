from django.urls import path
from .views import QuestionFilterView

urlpatterns = [
    path("question/filter/", QuestionFilterView.as_view(), name="filter-question"),
]
