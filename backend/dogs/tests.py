from django.test import TestCase
from .models import Dog

class DogModelTest(TestCase):

    def setUp(self):
        Dog.objects.create(
            name="Buddy",
            breed="Golden Retriever",
            age=3,
            price=500,
            location="New York",
            description="Friendly and playful",
            photo="path/to/photo.jpg",
            is_available=True,
            likes=0
        )

    def test_dog_creation(self):
        dog = Dog.objects.get(name="Buddy")
        self.assertEqual(dog.breed, "Golden Retriever")
        self.assertEqual(dog.age, 3)
        self.assertEqual(dog.price, 500)
        self.assertEqual(dog.location, "New York")
        self.assertEqual(dog.description, "Friendly and playful")
        self.assertTrue(dog.is_available)
        self.assertEqual(dog.likes, 0)

    def test_dog_str(self):
        dog = Dog.objects.get(name="Buddy")
        self.assertEqual(str(dog), "Buddy")