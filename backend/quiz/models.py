from django.db import models

TOPICS = (
    ("Culture", "Culture"),
    ("Mathematics", "Mathematics"),
    ("Logic", "Logic"),
    ("Sports", "Sports"),
)

DIFFICULTY = (
    ("Easy", "Easy"),
    ("Medium", "Medium"),
    ("Hard", "Hard"),
)


class Quiz(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=120)
    topic = models.CharField(max_length=120, choices=TOPICS)
    number_of_questions = models.IntegerField()
    time = models.IntegerField(help_text="duration of the quiz in minutes")
    required_score_to_pass = models.IntegerField(
        help_text="required score to pass the quiz in %"
    )
    difficulty = models.CharField(max_length=120, choices=DIFFICULTY)
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name}--{self.topic}"

    def get_questions(self):
        return self.question_set.all()
