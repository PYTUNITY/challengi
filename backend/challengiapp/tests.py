from django.test import TestCase
from .models import Question, Category, MultipleChoice, Puzzle, Answer, HistoryPoints
from accounts.models import CustomUser


# Models
class CategoryModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")

    def test_category_model(self):
        obj = Category.objects.get(name="Test Category")
        self.assertEqual(obj.name, "Test Category")


class QuestionModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )

    def test_question_model(self):
        obj = Question.objects.get(question="Test Question")
        self.assertEqual(obj.question, "Test Question")
        self.assertEqual(obj.difficulty_point, 1)
        self.assertEqual(obj.category.name, "Test Category")


class MultipleChoiceModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Test Answer", is_correct=True
        )

    def test_multiple_choice_model(self):
        obj = MultipleChoice.objects.get(answer_option="Test Answer")
        self.assertEqual(obj.is_correct, True)
        self.assertEqual(obj.question.question, "Test Question")


class PuzzleModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=2, category=self.category
        )
        self.puzzle = Puzzle.objects.create(
            question=self.question, puzzle={"Test Puzzle": ["part1", "part2"]}
        )

    def test_puzzle_model(self):
        obj = Puzzle.objects.get(question=self.question)
        self.assertEqual(obj.puzzle, {"Test Puzzle": ["part1", "part2"]})


class AnswerModelTestCase(TestCase):
    def setUp(self):
        self.user = CustomUser.objects.create(username="Test User", password="password")
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=3, category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Test Answer", is_correct=True
        )
        self.answer = Answer.objects.create(
            question=self.question,
            user=self.user,
            answer=self.multiple_choice,
            is_correct=True,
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
            three_weeks_ago_points=1,
        )

    def test_history_points_model(self):
        obj = HistoryPoints.objects.get(user=self.user)
        self.assertEqual(obj.points, 10)
        self.assertEqual(obj.last_week_points, 5)
        self.assertEqual(obj.two_weeks_ago_points, 2)
        self.assertEqual(obj.three_weeks_ago_points, 1)



from .serializers import (
    CategorySerializer,
    QuestionSerializer,
    MultipleChoiceSerializer,
    AnswerSerializer,
)


class CategorySerializerTest(TestCase):
    def setUp(self):
        self.category_data = {"name": "Test Category"}
        self.category = Category.objects.create(**self.category_data)
        self.serializer = CategorySerializer(instance=self.category)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(set(data.keys()), set(["id", "name"]))

    def test_name_field_content(self):
        data = self.serializer.data
        self.assertEqual(data["name"], self.category_data["name"])


class QuestionSerializerTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question_data = {
            "question": "Test Question",
            "difficulty_point": 5,
            "category": self.category,
        }
        self.question = Question.objects.create(**self.question_data)
        self.serializer = QuestionSerializer(instance=self.question)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(
            set(data.keys()),
            set(["id", "question", "difficulty_point", "category", "created_at"]),
        )

    def test_question_field_content(self):
        data = self.serializer.data
        self.assertEqual(data["question"], self.question_data["question"])


class MultipleChoiceSerializerTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )
        self.multiple_choice_data = {
            "question": self.question,
            "answer_option": "Test Answer",
            "is_correct": True,
        }
        self.multiple_choice = MultipleChoice.objects.create(
            **self.multiple_choice_data
        )
        self.serializer = MultipleChoiceSerializer(instance=self.multiple_choice)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(
            set(data.keys()), set(["id", "question", "answer_option", "is_correct"])
        )

    def test_answer_option_field_content(self):
        data = self.serializer.data
        self.assertEqual(
            data["answer_option"], self.multiple_choice_data["answer_option"]
        )


class AnswerSerializerTest(TestCase):
    def setUp(self):
        self.user = CustomUser.objects.create(username="Test User", password="password")
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=3, category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Test Answer", is_correct=True
        )
        self.answer_data = {
            "question": self.question,
            "user": self.user,
            "answer": self.multiple_choice,
            "is_correct": True,
        }
        self.answer = Answer.objects.create(**self.answer_data)
        self.serializer = AnswerSerializer(instance=self.answer)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(
            set(data.keys()),
            set(["id", "user", "question", "answer", "is_correct", "date"]),
        )

    def test_is_correct_field_content(self):
        data = self.serializer.data
        self.assertEqual(data["is_correct"], self.answer_data["is_correct"])


# Views
from rest_framework.test import APIClient
from rest_framework import status
from django.utils import timezone
from django.urls import reverse



class AnswerDetailViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = CustomUser.objects.create_user(
            username="testuser", phone="1234567890", password="password"
        )
        self.client.force_authenticate(user=self.user)


        self.category = Category.objects.create(name="Test Category")

        # Create Question with Category
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )

        # Create MultipleChoice option
        self.choice = MultipleChoice.objects.create(
            answer_option="Test Answer", is_correct=True, question=self.question
        )

        # Create Answer
        self.answer_date = timezone.now()
        self.answer = Answer.objects.create(
            user=self.user,
            question=self.question,
            answer=self.choice,
            is_correct=True,
            date=self.answer_date,
        )


        self.url = reverse("answer-detail", kwargs={"pk": self.answer.pk})

    def test_retrieve_answer(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        serializer_data = AnswerSerializer(self.answer).data
        self.assertEqual(response.data, serializer_data)

    def test_answer_not_found(self):
        response = self.client.get(reverse("answer-detail", kwargs={"pk": 999}))
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.url = reverse("filter-answer")

    def test_filter_by_date(self):
        response = self.client.get(
            self.url, {"date": self.answer_date.date().isoformat()}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["answer"], self.choice.id)

    def test_filter_by_invalid_date(self):
        response = self.client.get(self.url, {"date": "invalid-date"})
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_filter_by_question_id(self):
        response = self.client.get(self.url, {"question": self.question.id})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["answer"], self.choice.id)

    def test_filter_by_non_existing_question_id(self):
        response = self.client.get(self.url, {"question": 9999})  # Non-existing ID
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_filter_by_date_and_question_id(self):
        response = self.client.get(
            self.url,
            {"date": self.answer_date.date().isoformat(), "question": self.question.id},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["answer"], self.choice.id)

    def test_no_authentication(self):
        self.client.force_authenticate(user=None)
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient



from django.utils import timezone
from django.utils.dateparse import parse_date

#class QuestionDetailViewTest(TestCase):
class QuestionFilterViewTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=5, category=self.category
        )
        self.url = reverse("question_detail", kwargs={"pk": self.question.pk})

    def test_retrieve_question(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        serializer_data = QuestionSerializer(self.question).data
        self.assertEqual(response.data, serializer_data)

    def test_question_not_found(self):
        response = self.client.get(reverse("question_detail", kwargs={"pk": 999}))
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


    def test_filter_by_category(self):
        response = self.client.get(self.url, {"category": "Test Category"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["question"], "Test Question")

    def test_filter_by_date(self):
        today = timezone.now().date()
        response = self.client.get(self.url, {"created_at": today})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["question"], "Test Question")

    def test_filter_by_category_and_date(self):
        today = timezone.now().date()
        response = self.client.get(
            self.url, {"category": "Test Category", "created_at": today}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["question"], "Test Question")

    def test_filter_by_invalid_category(self):
        response = self.client.get(self.url, {"category": "Non existent Category"})
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_filter_by_invalid_date(self):
        response = self.client.get(self.url, {"created_at": "invalid-date"})
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_filter_by_nonexistent_date(self):
        response = self.client.get(self.url, {"created_at": "2021-01-01"})
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(
            response.data["detail"], "No records found for the provided date"
        )


# Create your tests here.
from django.test import TestCase

# Create your tests here.
from django.test import TestCase
from django.test import TestCase
from .models import Question, Category, MultipleChoice, Puzzle, Answer, HistoryPoints
from accounts.models import CustomUser

# Create your tests here.
# Models
class CategoryModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")

    def test_category_model(self):
        obj = Category.objects.get(name="Test Category")
        self.assertEqual(obj.name, "Test Category")


class QuestionModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )

    def test_question_model(self):
        obj = Question.objects.get(question="Test Question")
        self.assertEqual(obj.question, "Test Question")
        self.assertEqual(obj.difficulty_point, 1)
        self.assertEqual(obj.category.name, "Test Category")


class MultipleChoiceModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Test Answer", is_correct=True
        )

    def test_multiple_choice_model(self):
        obj = MultipleChoice.objects.get(answer_option="Test Answer")
        self.assertEqual(obj.is_correct, True)
        self.assertEqual(obj.question.question, "Test Question")


class PuzzleModelTestCase(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=2, category=self.category
        )
        self.puzzle = Puzzle.objects.create(
            question=self.question, puzzle={"Test Puzzle": ["part1", "part2"]}
        )

    def test_puzzle_model(self):
        obj = Puzzle.objects.get(question=self.question)
        self.assertEqual(obj.puzzle, {"Test Puzzle": ["part1", "part2"]})


class AnswerModelTestCase(TestCase):
    def setUp(self):
        self.user = CustomUser.objects.create(username="Test User", password="password")
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=3, category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Test Answer", is_correct=True
        )
        self.answer = Answer.objects.create(
            question=self.question,
            user=self.user,
            answer=self.multiple_choice,
            is_correct=True,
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
            three_weeks_ago_points=1,
        )

    def test_history_points_model(self):
        obj = HistoryPoints.objects.get(user=self.user)
        self.assertEqual(obj.points, 10)
        self.assertEqual(obj.last_week_points, 5)
        self.assertEqual(obj.two_weeks_ago_points, 2)
        self.assertEqual(obj.three_weeks_ago_points, 1)


# Serializers
from .serializers import (
    CategorySerializer,
    QuestionSerializer,
    MultipleChoiceSerializer,
    AnswerSerializer,
)


class CategorySerializerTest(TestCase):
    def setUp(self):
        self.category_data = {"name": "Test Category"}
        self.category = Category.objects.create(**self.category_data)
        self.serializer = CategorySerializer(instance=self.category)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(set(data.keys()), set(["id", "name"]))

    def test_name_field_content(self):
        data = self.serializer.data
        self.assertEqual(data["name"], self.category_data["name"])


class QuestionSerializerTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question_data = {
            "question": "Test Question",
            "difficulty_point": 5,
            "category": self.category,
        }
        self.question = Question.objects.create(**self.question_data)
        self.serializer = QuestionSerializer(instance=self.question)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(
            set(data.keys()),
            set(["id", "question", "difficulty_point", "category", "created_at"]),
        )

    def test_question_field_content(self):
        data = self.serializer.data
        self.assertEqual(data["question"], self.question_data["question"])


class MultipleChoiceSerializerTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=1, category=self.category
        )
        self.multiple_choice_data = {
            "question": self.question,
            "answer_option": "Test Answer",
            "is_correct": True,
        }
        self.multiple_choice = MultipleChoice.objects.create(
            **self.multiple_choice_data
        )
        self.serializer = MultipleChoiceSerializer(instance=self.multiple_choice)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(
            set(data.keys()), set(["id", "question", "answer_option", "is_correct"])
        )

    def test_answer_option_field_content(self):
        data = self.serializer.data
        self.assertEqual(
            data["answer_option"], self.multiple_choice_data["answer_option"]
        )


class AnswerSerializerTest(TestCase):
    def setUp(self):
        self.user = CustomUser.objects.create(username="Test User", password="password")
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=3, category=self.category
        )
        self.multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Test Answer", is_correct=True
        )
        self.answer_data = {
            "question": self.question,
            "user": self.user,
            "answer": self.multiple_choice,
            "is_correct": True,
        }
        self.answer = Answer.objects.create(**self.answer_data)
        self.serializer = AnswerSerializer(instance=self.answer)

    def test_contains_expected_fields(self):
        data = self.serializer.data
        self.assertEqual(
            set(data.keys()),
            set(["id", "user", "question", "answer", "is_correct", "date"]),
        )

    def test_is_correct_field_content(self):
        data = self.serializer.data
        self.assertEqual(data["is_correct"], self.answer_data["is_correct"])


# Views
from rest_framework.test import APIClient
from rest_framework import status
from django.utils import timezone
from django.urls import reverse


class AnswerCreateViewTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = CustomUser.objects.create_user(
            username="testuser", phone="1234567890", password="password"
        )
        self.client.force_authenticate(user=self.user)
        self.category = Category.objects.create(name="Test Category")
        self.question = Question.objects.create(
            question="Test Question", difficulty_point=3, category=self.category
        )
        self.correct_multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Correct Answer", is_correct=True
        )
        self.incorrect_multiple_choice = MultipleChoice.objects.create(
            question=self.question, answer_option="Incorrect Answer", is_correct=False
        )
        self.url = reverse("answer-create")

    def test_create_correct_answer(self):
        response = self.client.post(
            self.url,
            {
                "user": self.user.id,
                "question": self.question.id,
                "answer": self.correct_multiple_choice.id,
            },
            format="json",
        )
        print("Response data:", response.data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        answer = Answer.objects.get()
        self.assertEqual(answer.user, self.user)
        self.assertEqual(answer.is_correct, True)

    def test_create_incorrect_answer(self):
        response = self.client.post(
            self.url,
            {
                "user": self.user.id,
                "question": self.question.id,
                "answer": self.incorrect_multiple_choice.id,
            },
            format="json",
        )
        print("Response data:", response.data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        answer = Answer.objects.get()
        self.assertEqual(answer.user, self.user)
        self.assertEqual(answer.is_correct, False)

    def test_unauthenticated_access(self):
        self.client.force_authenticate(user=None)
        response = self.client.post(
            self.url,
            {
                "question": self.question.id,
                "answer": self.correct_multiple_choice.id,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

