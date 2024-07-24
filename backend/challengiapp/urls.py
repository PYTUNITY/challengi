from django.urls import path
from .views import CategoryCreateView, QuestionListCreateView, QuestionFilterView,QuestionDetailView

urlpatterns = [
    path('question/<int:id>/', QuestionDetailView.as_view(), name='question_detail'),

]
