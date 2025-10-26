from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Dog, WebsiteSettings, ContactMessage
from .serializers import DogSerializer, WebsiteSettingsSerializer, ContactMessageSerializer

class DogViewSet(viewsets.ModelViewSet):
    queryset = Dog.objects.all()
    serializer_class = DogSerializer

    def perform_create(self, serializer):
        serializer.save()

    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        """Increment likes for a dog"""
        dog = self.get_object()
        dog.likes += 1
        dog.save()
        serializer = self.get_serializer(dog)
        return Response(serializer.data, status=status.HTTP_200_OK)

class WebsiteSettingsView(APIView):
    def get(self, request):
        """Get website settings"""
        try:
            settings = WebsiteSettings.objects.first()
            if settings:
                serializer = WebsiteSettingsSerializer(settings, context={'request': request})
                return Response(serializer.data)
            else:
                # Return default settings if none exist
                default_settings = {
                    'site_name': 'Dogon',
                    'logo_url': None,
                    'favicon_url': None,
                    'description': '',
                    'contact_email': '',
                    'contact_phone': ''
                }
                return Response(default_settings)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class ContactMessageView(APIView):
    def post(self, request):
        """Create a new contact message"""
        serializer = ContactMessageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Thank you for your message! We will get back to you soon.',
                'data': serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)