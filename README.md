# Vision Track ✨ — AI Career Counselor

Vision Track is a full-stack AI-powered career counseling application designed to provide personalized guidance to students and professionals. It uses a conversational AI to understand a user's background, analyze their resume, and generate a detailed career roadmap with actionable steps and resources.

## Table of Contents

- [Project Overview](#project-overview)
- [Live Demo](#live-demo)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Local Development Setup](#local-development-setup)
  - [Prerequisites](#prerequisites)
  - [Backend Setup (Django)](#backend-setup-django)
  - [Frontend Setup (React)](#frontend-setup-react)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [API Endpoints](#api-endpoints)

## Project Overview

This repository contains the complete source code for Vision Track, an application that provides an interactive, AI-powered career counseling experience. It consists of:

- A Django backend that serves a REST API, manages user sessions, and orchestrates calls to the Groq LLM API for intelligent responses.
- A React frontend that provides a seamless user flow, including a multi-step questionnaire, an interactive chat interface, and a dynamic roadmap visualization page.
- Integration with the Groq API to power the conversational AI with fast language models.

## Live Demo

You can access the live, deployed version of the application here:

- **Frontend (Vercel)**: https://vision-track-frontend.vercel.app/
- **Backend API (Render)**: https://vision-track-prototype.onrender.com/

## Tech Stack

- **Frontend**: React, Tailwind CSS
- **Backend**: Django, Django REST Framework
- **Database**: PostgreSQL
- **AI / LLM**: Groq API (using models like llama-3.1-8b-instant)
- **Key Libraries**: langchain, pypdf, faiss-cpu (for resume processing)
- **Deployment**: Vercel (Frontend), Render (Backend)

## Repository Structure

```
vision-track-prototype/
├── backend/
│   ├── api/                # Django app: models, views, llm_engine.py
│   ├── counseling_ai/      # Django project: settings.py, urls.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components (Questionnaire, Chat, Roadmap)
│   │   └── services/       # Central API handling (api.js)
│   ├── package.json
│   └── .env.local          # Example environment file
└── README.md
```

## Local Development Setup

### Prerequisites

- Git
- Python 3.10+ and Pip
- Node.js 16+ and npm
- A Groq API Key

### Backend Setup (Django)

1. **Clone the Repository**

   ```bash
   git clone https://github.com/Ayanokouji-sama/Vision-Track-Prototype.git
   cd Vision-Track-Prototype
   ```

2. **Navigate to Backend and Set Up Virtual Environment**

   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows, use `.\venv\Scripts\activate`
   ```

3. **Install Dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Environment Variables**

   Create a file named `.env` in the `backend/` directory.

   Add your Django secret key and Groq API key:

   ```env
   SECRET_KEY='your-strong-django-secret-key'
   GROQ_API_KEY='your-gsk_...-groq-api-key'
   ```

5. **Run Migrations and Server**

   Before running the server, fix the Python path by adding the code from our conversation to `manage.py`.

   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

   The backend will be live at http://127.0.0.1:8000.

### Frontend Setup (React)

1. **Navigate to Frontend in a new terminal**

   ```bash
   cd frontend
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Configure Environment Variables**

   Create a file named `.env.local` in the `frontend/` directory.

   Point it to your local backend API:

   ```env
   REACT_APP_API_URL=http://127.0.0.1:8000/api
   ```

4. **Run the Frontend**

   ```bash
   npm start
   ```

   The application will be accessible at http://localhost:3000.

## Environment Variables

This project requires environment variables for both local development and production deployment.

### Backend (.env)

- `SECRET_KEY`: A unique, secret key for your Django application.
- `GROQ_API_KEY`: Your API key for the Groq service.
- `DATABASE_URL`: (For production on Render) The connection string for your PostgreSQL database.

### Frontend (.env.local or Vercel Settings)

- `REACT_APP_API_URL`: The absolute URL to your deployed backend API (e.g., `https://vision-track-prototype.onrender.com/api`).

## Deployment

The application is configured for deployment on Vercel and Render.

### Frontend (Vercel):

- Connect your Git repository to a new Vercel project.
- Set the `REACT_APP_API_URL` environment variable in the Vercel project settings.
- Deployments are triggered automatically on pushes to the main branch.

### Backend (Render):

- Connect your Git repository to a new "Web Service" on Render.
- Set the necessary environment variables (`SECRET_KEY`, `GROQ_API_KEY`, `DATABASE_URL`, `PYTHONPATH`).
- Use the build and start commands determined during our debugging sessions.

## API Endpoints

The backend exposes the following REST endpoints, all prefixed with `/api`:

- `POST /submit_questionnaire/`: Creates a new chat session.
- `POST /send_message/`: Sends a user message and gets an AI response.
- `POST /upload_resume/`: Uploads a user's resume for analysis.
- `GET /roadmap/<session_id>/`: Retrieves the generated career roadmap JSON.