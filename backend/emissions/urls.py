from django.urls import path
from .views import get_emissions   # this name must match

urlpatterns = [
    path('emissions/', get_emissions),
]