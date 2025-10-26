from rest_framework import serializers
from .models import Dog, WebsiteSettings, ContactMessage

class DogSerializer(serializers.ModelSerializer):
    photo_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Dog
        # include all fields and add a read-only photo_url
        fields = '__all__'
        read_only_fields = ('id', 'likes', 'created_at', 'photo_url')

    def get_photo_url(self, obj):
        request = self.context.get('request')
        if obj.photo and hasattr(obj.photo, 'url'):
            url = obj.photo.url
            if request is not None:
                return request.build_absolute_uri(url)
            return url
        return None

    def validate_price(self, value):
        # ensure price is non-negative
        if value is not None and value < 0:
            raise serializers.ValidationError("Price must be non-negative.")
        return value

class WebsiteSettingsSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField(read_only=True)
    favicon_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = WebsiteSettings
        fields = '__all__'
        read_only_fields = ('id', 'created_at', 'updated_at', 'logo_url', 'favicon_url')

    def get_logo_url(self, obj):
        request = self.context.get('request')
        if obj.logo and hasattr(obj.logo, 'url'):
            url = obj.logo.url
            if request is not None:
                return request.build_absolute_uri(url)
            return url
        return None

    def get_favicon_url(self, obj):
        request = self.context.get('request')
        if obj.favicon and hasattr(obj.favicon, 'url'):
            url = obj.favicon.url
            if request is not None:
                return request.build_absolute_uri(url)
            return url
        return None

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ('name', 'email', 'subject', 'message')
        
    def validate_email(self, value):
        # Basic email validation
        if not value or '@' not in value:
            raise serializers.ValidationError("Please enter a valid email address.")
        return value