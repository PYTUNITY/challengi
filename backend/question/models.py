from django.db import models
from quiz.models import Quiz

Type = (
    ("Multiple Choice", "Multiple Choice"),
    ("Single Choice", "Single Choice"),
    ("True/False", "True/False"),
)


class Question(models.Model):
    id = models.AutoField(primary_key=True)
    question = models.CharField(max_length=150)
    type = models.CharField(max_length=120, choices=Type)
    quiz = models.ForeignKey(
        "quiz.Quiz", on_delete=models.CASCADE
    )  # Use string reference to avoid direct import
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.question}"

    def get_answers(self):
        return self.answer_set.all()


class Answer(models.Model):
    id = models.AutoField(primary_key=True)
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    answer = models.CharField(max_length=120)
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return f"Question: {self.question}, Answer: {self.answer}, Correct answer: {self.is_correct}"
