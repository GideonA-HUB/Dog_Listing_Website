# Dogon - Dog Marketplace

A modern, responsive dog marketplace website built with Django REST Framework and React.

## Features

- 🐕 Browse and search dogs with beautiful cards
- ❤️ Like and favorite dogs (persisted in backend and localStorage)
- 🛒 Add dogs to favorites and view them in a dedicated page
- 🖼️ Dynamic image loading with proper URLs
- 📱 Fully responsive design with TailwindCSS
- ⚙️ Admin panel for managing dogs and website settings
- 🎨 Customizable branding (logo, favicon, site name)
- 🔄 Real-time like updates
- 📄 Pagination support
- 🎯 Modern UI with smooth transitions

## Tech Stack

- **Backend**: Django 4.2, Django REST Framework, SQLite
- **Frontend**: React 18, Vite, TailwindCSS, Zustand
- **State Management**: Zustand for global state
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: TailwindCSS with responsive design

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd Dogon/backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Set up initial website settings:
   ```bash
   python manage.py setup_website
   ```

6. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

7. Start the development server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Dogon/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

- **Admin Panel**: Visit `http://localhost:8000/admin/` to manage dogs and website settings
- **Frontend**: Visit `http://localhost:5173/` to view the application
- **API**: Backend API runs on `http://localhost:8000/api/`

## Admin Features

- **Dog Management**: Add, edit, delete dogs with photos
- **Website Settings**: Customize site name, logo, favicon, contact info
- **Bulk Operations**: Filter and search dogs
- **Image Upload**: Upload dog photos and website assets

## API Endpoints

### Dogs
- `GET /api/dogs/` - List all dogs (with pagination)
- `GET /api/dogs/{id}/` - Get dog details
- `POST /api/dogs/` - Create new dog (admin only)
- `PUT /api/dogs/{id}/` - Update dog (admin only)
- `DELETE /api/dogs/{id}/` - Delete dog (admin only)
- `POST /api/dogs/{id}/like/` - Like a dog

### Website Settings
- `GET /api/settings/` - Get website settings (logo, favicon, etc.)

## Project Structure

```
Dogon/
├── backend/
│   ├── dogon/           # Django project settings
│   ├── dogs/            # Dogs app
│   │   ├── models.py    # Dog and WebsiteSettings models
│   │   ├── views.py     # API views
│   │   ├── serializers.py # DRF serializers
│   │   ├── admin.py     # Admin configuration
│   │   └── urls.py      # URL routing
│   ├── media/           # Uploaded files
│   ├── static/          # Static files
│   └── manage.py
└── frontend/
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/       # Page components
    │   ├── store/       # Zustand store
    │   ├── api/         # API functions
    │   └── App.jsx      # Main app component
```

## Key Features

### For Users
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Fast Loading**: Optimized images and lazy loading
- **Favorites**: Save dogs to favorites (persisted locally)
- **Like System**: Like dogs with real-time updates
- **Search & Filter**: Find dogs by breed, location, price
- **Detailed Views**: Full dog information with photos

### For Admins
- **Easy Management**: Django admin interface
- **Bulk Operations**: Manage multiple dogs at once
- **Image Upload**: Upload dog photos and website assets
- **Website Customization**: Set logo, favicon, site name
- **Contact Management**: Set contact information

## Development

### Adding New Features

1. **Backend**: Add models, serializers, views in `dogs/` app
2. **Frontend**: Add components in `src/components/` or pages in `src/pages/`
3. **State**: Update Zustand store in `src/store/useStore.js`
4. **API**: Add API functions in `src/api/api.js`

### Database

The project uses SQLite for development. For production, consider PostgreSQL or MySQL.

### Static Files

- **Development**: Files served by Django
- **Production**: Use WhiteNoise or AWS S3 for static file serving

## Deployment

### Backend (Django)
1. Set `DEBUG = False` in settings
2. Configure `ALLOWED_HOSTS`
3. Set up proper database (PostgreSQL recommended)
4. Configure static file serving
5. Set up media file serving

### Frontend (React)
1. Build the project: `npm run build`
2. Serve static files with nginx or similar
3. Configure API base URL for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.