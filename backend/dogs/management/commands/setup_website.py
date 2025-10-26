from django.core.management.base import BaseCommand
from dogs.models import WebsiteSettings

class Command(BaseCommand):
    help = 'Set up initial website settings'

    def handle(self, *args, **options):
        if not WebsiteSettings.objects.exists():
            WebsiteSettings.objects.create(
                site_name="Dogon",
                description="Your trusted marketplace for finding the perfect dog companion. Browse our collection of healthy, well-cared-for dogs from reputable breeders and owners.",
                contact_email="contact@dogon.com",
                contact_phone="+1 (555) 123-4567"
            )
            self.stdout.write(
                self.style.SUCCESS('Successfully created initial website settings')
            )
        else:
            self.stdout.write(
                self.style.WARNING('Website settings already exist')
            )
