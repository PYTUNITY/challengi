from rest_framework import serializers
from .models import Question, Category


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
