from django.utils import timezone
from django.db import models
from accounts.models import CustomUser

# Define the Category model
class Category(models.Model):
    name = models.CharField(max_length=150)

    def __str__(self):
        return self.name


# Define the Question model
class Question(models.Model):
    question = models.CharField(max_length=150)
    difficulty_point = models.IntegerField()
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    created_at = models.DateTimeField(default=timezone.now, editable=False)

    def __str__(self):
        return f"{self.question} (Difficulty: {self.difficulty_point})"

    def get_answers(self):
        return self.multiplechoice_set.all()


# Define the MultipleChoice model
class MultipleChoice(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    answer_option = models.CharField(max_length=120, default="Unknown")
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return f"MultipleChoice Answer: {self.answer_option} for Question ID: {self.question.id}"


# Define the Puzzle model
class Puzzle(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    puzzle = models.JSONField()

    def __str__(self):
        return f"Puzzle for Question ID: {self.question.id}"


# Define the Answer model
class Answer(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    answer = models.ForeignKey(MultipleChoice, on_delete=models.CASCADE)
    is_correct = models.BooleanField(default=False)
    date = models.DateTimeField(default=timezone.now, editable=False)

    def __str__(self):
        return f"Answer by {self.user.username} for Question ID: {self.question.id}"


# Define the HistoryPoints model
class HistoryPoints(models.Model):
    user = models.ForeignKey(
        CustomUser, related_name="history_points", on_delete=models.CASCADE
    )
    points = models.IntegerField(default=0)
    last_week_points = models.IntegerField(default=0)
    two_weeks_ago_points = models.IntegerField(default=0)
    three_weeks_ago_points = models.IntegerField(default=0)

    def __str__(self):
        return f"Points for {self.user.username} : {self.points}"
