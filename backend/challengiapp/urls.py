from django.urls import path
from .views import QuestionDetailView

urlpatterns = [
    path(
        "question/get/<int:pk>/", QuestionDetailView.as_view(), name="question_detail"
    ),
]
