# AI Study Assistant

An AI-powered study platform designed to help students transform their study materials into concise summaries and interactive quizzes using artificial intelligence.

Built with React, FastAPI, SQLite and the OpenAI API.

## Features

- **AI Summarisation** — Transform lengthy study notes into concise, easy-to-understand summaries.
- **Quiz Generation** — Automatically generate multiple-choice questions from study materials.
- **Randomised Answers** — Shuffle answer options to improve the learning experience.
- **AI Connection Testing** — Verify connectivity to the OpenAI API.
- **Error Handling** — Clear feedback for API authentication, billing and connection issues.
- **Local Database** — Store study materials using SQLite.
- **Secure Configuration** — Manage API credentials through environment variables.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend |
| Vite | Frontend development environment |
| Tailwind CSS | User interface styling |
| Python | Backend programming language |
| FastAPI | REST API framework |
| SQLite | Database |
| OpenAI API | AI-powered content generation |

## Getting Started

### Prerequisites

- Python 3.11 or later
- Node.js 20 or later
- npm
- An OpenAI API key
- Git (optional)

### 1. Download the repository

Clone this repository using GitHub or download and extract the source code.

Open a terminal inside the project directory.

### 2. Configure the backend

Navigate to the server directory:

    cd server

Create a Python virtual environment:

    python -m venv .venv

Activate the virtual environment on Windows:

    .\.venv\Scripts\Activate.ps1

For macOS or Linux:

    source .venv/bin/activate

Install the required dependencies:

    pip install -r requirements.txt

Create a `.env` file inside the `server` directory using `.env.example` as a template.

    OPENAI_API_KEY=your_api_key_here
    OPENAI_MODEL=gpt-4o-mini

Never commit your actual API key to GitHub.

Start the backend server:

    python -m uvicorn main:app --host 127.0.0.1 --port 8000

The backend will be available at:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

### 3. Configure the frontend

Open a separate terminal from the project root:

    cd web
    npm install
    npm run dev

Open the application in your browser:

http://localhost:5173

## How It Works

1. Enter a title and paste your study materials into the application.
2. The frontend sends the study materials to the FastAPI backend.
3. The backend processes the request using the OpenAI API.
4. AI-generated summaries are returned and displayed.
5. Students can generate multiple-choice quizzes to test their understanding.

## System Architecture

    React Frontend
          |
          v
    FastAPI Backend
          |
          +---- OpenAI API
          |
          +---- SQLite Database

The application separates frontend presentation, backend processing, AI integration and data storage to support future development and scalability.

## Project Structure

    ai-study-assistant/
    ├── server/
    │   ├── main.py
    │   ├── requirements.txt
    │   └── .env.example
    ├── web/
    │   ├── src/
    │   ├── package.json
    │   └── vite.config.js
    ├── .gitignore
    └── README.md

## Development Roadmap

### Phase 1 — Core Functionality

- [x] React frontend
- [x] FastAPI backend
- [x] SQLite integration
- [x] OpenAI API integration
- [x] Study material summarisation
- [x] Multiple-choice quiz generation
- [x] AI connection diagnostics

### Phase 2 — Enhanced Learning Tools

- [ ] PDF and document uploads
- [ ] AI-generated flashcards
- [ ] Adjustable quiz difficulty
- [ ] Detailed answer explanations
- [ ] Customisable summary lengths
- [ ] AI study chatbot

### Phase 3 — Personalisation

- [ ] User authentication
- [ ] Personal study dashboard
- [ ] Study history
- [ ] Progress tracking
- [ ] Spaced repetition
- [ ] Personalised study recommendations

### Phase 4 — Production Deployment

- [ ] Cloud database integration
- [ ] Responsive mobile interface
- [ ] API rate limiting
- [ ] Automated testing
- [ ] Cloud deployment
- [ ] Production security improvements

## Security

API credentials are managed through environment variables and should never be exposed in frontend code or committed to version control.

The `.gitignore` file excludes sensitive configuration files, local databases and development dependencies.

This project is currently intended for local development. Authentication, authorisation and API usage controls are required before public deployment.

## API Usage

This application requires an OpenAI API key for AI-powered functionality. API usage may incur costs depending on the selected model and request volume.

OpenAI API billing is separate from ChatGPT subscriptions.

## Project Status

**Version:** 0.2.0  
**Status:** Active Development

Core functionality has been implemented. Live API integration and end-to-end testing are ongoing.

## Project Motivation

AI Study Assistant was developed to explore how artificial intelligence can improve the learning experience by reducing the time students spend manually summarising information and creating revision materials.

The long-term goal is to develop an accessible, intelligent learning platform that supports students throughout their education while demonstrating practical skills in full-stack development, REST APIs, database management and AI integration.

## Contributions

Feedback, feature suggestions and bug reports are welcome through GitHub Issues.

---

Built with Python, React and artificial intelligence.
