# Pick Me Frontend

## Project description
This portfolio web page is part of a DevOps course in my Java developer education. The assignment is to create and deploy a portfolio web page with frontend and backend in separate projects. This repository contains the frontend part. https://ylvakodar.netlify.app/ 

I chose React for this project for learning purposes, never having used it before. The project is based on my existing portfolio page "Pick Me", originally hosted on GitHub Pages: https://github.com/YlvaKodar/PickMe

## Features
- Multilingual support: English and Swedish language toggle using i18next.
- Responsive design: Mobile-friendly Bootstrap theme.
- Contact form: Integrated with backend for message handling and email notifications.

## None Limitation and the very large room for improvements
### Not yet implemented
- CI/CD Pipeline
- Unit tests
- Responsive design (some Bootstrap Resume template responsive features not fully converted to React patterns)
- CSS organization (all styles currently in App.css, should be split into component-specific CSS modules)

## Tech Stack
- Frontend Framework: React
- Styling: Bootstrap ([Start Bootstrap Resume Theme](https://startbootstrap.com/theme/resume))
- Internationalization: i18next
- Deployment: Netlify (https://www.netlify.com/)

## Backend Project
The backend is a Java Spring Boot Maven project, previously deployed on Railway (but currently undeployed). It uses a PostgreSQL database hosted on Render and the Brevo emailing service for saving messages and sending notifications when the contact form is used.
http://github.com/YlvaKodar/pick-me-backend
http://pick-me-backend-production.up.railway.app


## Project Structure
```
pick-me-frontend/
├── public/
│   ├── favicon_io/          # Favicon assets
│   ├── images/              # Static images
│   ├── pdf/                 # PDF files
│   ├── videos/              # Video assets
│   ├── favicon.ico          # Site favicon
│   ├── index.html           # HTML template
│   └── robots.txt           # SEO crawler instructions
│
├── src/
│   ├── components/          # React components
│   ├── constants/           # Constants and configuration
│   ├── locales/             # i18next translation files (en, sv)
│   ├── utils/               # Utility functions
│   ├── App.css              # Main styles (from Bootstrap Resume template)
│   ├── App.jsx               # Root component
│   ├── i18n.js              # i18next configuration
│   ├── index.css            # Global styles
│   └── index.js             # Application entry point
│
└── package.json             # Project dependencies
```

