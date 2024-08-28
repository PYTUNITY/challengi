from rest_framework import serializers
from .models import Question, Category, MultipleChoice, Answer
from accounts.models import CustomUser


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name"]

    def create(self, validated_data):
        return Category.objects.create(**validated_data)


class QuestionSerializer(serializers.ModelSerializer):
    category = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all())

    class Meta:
        model = Question
        fields = ["id", "question", "difficulty_point", "category", "created_at"]

    def create(self, validated_data):
        return Question.objects.create(**validated_data)


class MultipleChoiceSerializer(serializers.ModelSerializer):
    question = serializers.PrimaryKeyRelatedField(queryset=Question.objects.all())

    class Meta:
        model = MultipleChoice
        fields = ["id", "question", "answer_option", "is_correct"]

    def create(self, validated_data):
        return MultipleChoice.objects.create(**validated_data)


class AnswerSerializer(serializers.ModelSerializer):
    question = serializers.PrimaryKeyRelatedField(queryset=Question.objects.all())
    answer = serializers.PrimaryKeyRelatedField(queryset=MultipleChoice.objects.all())
    user = serializers.PrimaryKeyRelatedField(queryset=CustomUser.objects.all())

    class Meta:
        model = Answer
        fields = ["id", "user", "question", "answer", "is_correct", "date"]

    def create(self, validated_data):
        # Automatically set the user and is_correct fields
        user = self.context["request"].user
        answer = validated_data.get("answer")
        is_correct = answer.is_correct if answer else False
        validated_data["is_correct"] = is_correct
        validated_data["user"] = user
        return Answer.objects.create(**validated_data)
