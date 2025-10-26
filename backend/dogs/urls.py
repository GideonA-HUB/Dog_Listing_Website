from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'dogs', views.DogViewSet, basename='dog')

urlpatterns = [
    path('', include(router.urls)),
    path('settings/', views.WebsiteSettingsView.as_view(), name='website-settings'),
    path('contact/', views.ContactMessageView.as_view(), name='contact-message'),
]