from django.urls import path
from .views import CategoryCreateView , QuestionListCreateView,QuestionFilterView

urlpatterns = [
    path("category/post/", CategoryCreateView.as_view(), name="post-category"),
    path("question/post/", QuestionListCreateView.as_view(), name="post-question"),
    path("question/filter/", QuestionFilterView.as_view(), name="filter-question")



]
