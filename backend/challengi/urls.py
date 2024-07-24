from django.contrib import admin
from django.urls import path, re_path, include
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

# Define the schema view for API documentation
schema_view = get_schema_view(
    openapi.Info(
        title="Challengi API Documentation",
        default_version="v1",
        description="API documentation for our Challengi project",
        terms_of_service="https://www.google.com/policies/terms/",
        contact=openapi.Contact(email="khairibrahmi00@gmail.com"),
        license=openapi.License(name="BSD License"),
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)

# Define the URL patterns for the project
urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/accounts/", include("accounts.urls")),  # Fixed the typo in the path
    path("api/challengiapp/", include("challengiapp.urls")),
    
    re_path(
        r"^swagger(?P<format>\.json|\.yaml)$",
        schema_view.without_ui(cache_timeout=0),
        name="schema-json",
    ),
    re_path(
        r"^swagger/$",
        schema_view.with_ui("swagger", cache_timeout=0),
        name="schema-swagger-ui",
    ),
    re_path(
        r"^redoc/$",
        schema_view.with_ui("redoc", cache_timeout=0),
        name="schema-redoc",
    ),
]
