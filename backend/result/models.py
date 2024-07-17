from django.db import models
from quiz.models import Quiz  
from accounts.models import CustomUser  

# Create your models here.
class Result(models.Model):
    id = models.AutoField(primary_key=True)
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE)
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    score = models.FloatField()
    completed = models.BooleanField(default=False)
    started = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}--{self.quiz.name}"  # Adjust to display user and quiz names correctly
