from django.contrib import admin
from .models import Question, Category, MultipleChoice, Puzzle, Answer, HistoryPoints


class MultipleChoiceInline(admin.TabularInline):
    model = MultipleChoice
    extra = 1


class QuestionAdmin(admin.ModelAdmin):
    list_display = ("question", "difficulty_point", "category")
    list_filter = ("category", "difficulty_point")
    search_fields = ("question",)
    ordering = ("difficulty_point", "question")
    inlines = [MultipleChoiceInline]


class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name",)
    search_fields = ("name",)
    ordering = ("name",)


class PuzzleAdmin(admin.ModelAdmin):
    list_display = ("question",)
    search_fields = ("question__question",)
    ordering = ("question",)


class AnswerAdmin(admin.ModelAdmin):
    list_display = ("question", "user", "answer", "is_correct", "date")
    search_fields = ("user__username", "question__question", "answer__answer_option")
    ordering = ("question", "user")


class HistoryPointsAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "points",
        "last_week_points",
        "two_weeks_ago_points",
        "three_weeks_ago_points",
    )
    list_filter = ("user",)
    search_fields = ("user__username",)
    ordering = ["user"]


# Register your models with the admin site
admin.site.register(Question, QuestionAdmin)
admin.site.register(Category, CategoryAdmin)
admin.site.register(MultipleChoice)
admin.site.register(Puzzle, PuzzleAdmin)
admin.site.register(Answer, AnswerAdmin)
admin.site.register(HistoryPoints, HistoryPointsAdmin)
