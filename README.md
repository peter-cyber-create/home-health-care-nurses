# Home Health Care Nurses Website

A modern, responsive website for Home Health Care Nurses - Bringing Professional Healthcare to Your Doorstep in Kampala, Uganda.

## Project Structure

```
homecare-frontend/    # React frontend application
homecare-backend/     # Node.js/Express backend API
```

## Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Multi-page Navigation**: Home, About, Services, and Contact pages
- **Contact Form**: Functional contact form with backend API integration
- **Mobile Responsive**: Fully responsive design for all devices
- **Professional Design**: Clean, modern interface suitable for healthcare services

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd homecare-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Backend Setup

1. Navigate to the backend directory:
```bash
cd homecare-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

## Building for Production

### Frontend
```bash
cd homecare-frontend
npm run build
```

The built files will be in the `dist/` directory.

### Backend
The backend is ready for production. Make sure to:
- Set `NODE_ENV=production` in your `.env` file
- Configure proper database connection if needed
- Set up email service for contact form notifications

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Vite
- CSS3 (Custom CSS with CSS Variables)

### Backend
- Node.js
- Express.js
- CORS
- Body Parser
- Nodemailer (for email functionality)

## Contact Information

- **Phone**: 0200930565
- **WhatsApp**: 0200930565
- **Email**: homehealthcarenurses@gmail.com
- **Website**: www.homehealthcarenursesuganda.com
- **Location**: Wandegeya, Kampala, Uganda

## License

© 2025 Home Health Care Nurses. All rights reserved.

