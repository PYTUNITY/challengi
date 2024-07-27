from django.test import TestCase
from .models import Question,Category, MultipleChoice, Puzzle, Answer, HistoryPoints
from accounts.models import CustomUser

# Create your tests here.
#Models
class CategoryModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")

    def test_category_model(self):
        obj=Category.objects.get(name="Test Category")
        self.assertEqual(obj.name,"Test Category")

class QuestionModelTestCase(TestCase):
    def setUp(self):
        self.category=Category.objects.create(name="Test Category")
        self.question=Question.objects.create(question="Test Question",difficulty_point=1,category=self.category)
    
    def test_question_model(self):
        obj=Question.objects.get(question="Test Question")
        self.assertEqual(obj.question,"Test Question")
        self.assertEqual(obj.difficulty_point,1)
        self.assertEqual(obj.category.name,"Test Category")

class MultipleChoiceModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question",
            difficulty_point=1,
            category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question,
            answer_option="Test Answer",
            is_correct=True
        )

    def test_multiple_choice_model(self):
        obj = MultipleChoice.objects.get(answer_option="Test Answer")
        self.assertEqual(obj.is_correct, True)
        self.assertEqual(obj.question.question, "Test Question")


class PuzzleModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question",
            difficulty_point=2,
            category=self.category
        )
        self.puzzle = Puzzle.objects.create(
            question=self.question,
            puzzle={"Test Puzzle": ["part1", "part2"]}
        )

    def test_puzzle_model(self):
        obj = Puzzle.objects.get(question=self.question)
        self.assertEqual(obj.puzzle, {"Test Puzzle": ["part1", "part2"]})


class AnswerModelTestCase(TestCase):
    def setUp(self):
        self.user = CustomUser.objects.create(username="Test User", password="password")
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question",
            difficulty_point=3,
            category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question,
            answer_option="Test Answer",
            is_correct=True
        )
        self.answer = Answer.objects.create(
            question=self.question,
            user=self.user,
            answer=self.multiple_choice,
            is_correct=True
        )

    def test_answer_model(self):
        obj = Answer.objects.get(user=self.user)
        self.assertEqual(obj.answer.answer_option, "Test Answer")
        self.assertEqual(obj.is_correct, True)


class HistoryPointsModelTestCase(TestCase):
    def setUp(self):
        self.user = CustomUser.objects.create(username="Test User", password="password")
        self.history_points = HistoryPoints.objects.create(
            user=self.user,
            points=10,
            last_week_points=5,
            two_weeks_ago_points=2,
            three_weeks_ago_points=1
        )

    def test_history_points_model(self):
        obj = HistoryPoints.objects.get(user=self.user)
        self.assertEqual(obj.points, 10)
        self.assertEqual(obj.last_week_points, 5)
        self.assertEqual(obj.two_weeks_ago_points, 2)
        self.assertEqual(obj.three_weeks_ago_points, 1)