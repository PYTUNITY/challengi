from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils.translation import gettext_lazy as _
from .models import CustomUser, Subscription
from django.contrib.auth.forms import UserChangeForm, UserCreationForm
from django import forms

# Custom forms for creating and changing user instances
class CustomUserCreationForm(UserCreationForm):
    class Meta(UserCreationForm.Meta):
        model = CustomUser
        fields = ("username", "phone")


class CustomUserChangeForm(UserChangeForm):
    class Meta(UserChangeForm.Meta):
        model = CustomUser
        fields = ("username", "phone", "is_active", "is_staff")


# Inline admin for Subscription model
class SubscriptionInline(admin.TabularInline):
    model = Subscription
    extra = 1


# Custom admin for CustomUser model
class CustomUserAdmin(UserAdmin):
    add_form = CustomUserCreationForm
    form = CustomUserChangeForm
    model = CustomUser
    list_display = (
        "username",
        "phone",
        "is_staff",
        "is_active",
    )
    list_filter = (
        "is_staff",
        "is_active",
    )
    fieldsets = (
        (None, {"fields": ("username", "phone", "password")}),
        (_("Permissions"), {"fields": ("is_staff", "is_active")}),
        (_("Important dates"), {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "username",
                    "phone",
                    "password1",
                    "password2",
                    "is_staff",
                    "is_active",
                ),
            },
        ),
    )
    search_fields = (
        "username",
        "phone",
    )
    ordering = ("username",)
    inlines = [SubscriptionInline]  # Add the inline form here


# Register the models with the admin site
admin.site.register(CustomUser, CustomUserAdmin)
admin.site.register(Subscription)
