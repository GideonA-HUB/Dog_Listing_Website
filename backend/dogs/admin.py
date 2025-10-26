from django.contrib import admin
from .models import Dog, WebsiteSettings, ContactMessage

@admin.register(Dog)
class DogAdmin(admin.ModelAdmin):
    list_display = ('name', 'breed', 'age', 'price', 'location', 'is_available', 'likes', 'created_at')
    list_filter = ('breed', 'is_available', 'created_at')
    search_fields = ('name', 'breed', 'location')
    list_editable = ('is_available',)
    ordering = ('-created_at',)
    readonly_fields = ('likes', 'created_at')

@admin.register(WebsiteSettings)
class WebsiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('site_name', 'contact_email', 'contact_phone', 'updated_at')
    fields = ('site_name', 'logo', 'favicon', 'description', 'contact_email', 'contact_phone')
    
    def has_add_permission(self, request):
        # Only allow one settings instance
        return not WebsiteSettings.objects.exists()

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'is_read', 'created_at')
    list_filter = ('is_read', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')
    list_editable = ('is_read',)
    ordering = ('-created_at',)
    readonly_fields = ('created_at',)
    
    def get_queryset(self, request):
        return super().get_queryset(request).select_related()