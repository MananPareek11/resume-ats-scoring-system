# Quickstart Guide

This tutorial provides step-by-step instructions for installing dependencies, initializing the database, seeding sample data, and launching the local development environment for the **Resume ATS Analysis System**.

---

## Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0.0 or higher) & `npm`
- **Python** (v3.10.0 or higher) & `pip`
- **Git**

---

## Step 1: Clone Repository

```bash
git clone https://github.com/MananPareek11/resume-ats-scoring-system.git
cd resume-ats-scoring-system
```

---

## Step 2: Set Up Backend (Django REST Framework)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   
   # Windows (PowerShell)
   .\venv\Scripts\Activate.ps1
   
   # macOS / Linux
   source venv/bin/activate
   ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Download NLTK corpora (Punkt, Stopwords, WordNet):
   ```bash
   python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('wordnet')"
   ```

5. Apply SQLite database migrations and seed sample data:
   ```bash
   python manage.py migrate
   python seed_data.py
   ```

6. Start the Django backend API server:
   ```bash
   python manage.py runserver 8000
   ```
   > Backend server running at `http://127.0.0.1:8000/api/`

---

## Step 3: Set Up Frontend (React.js + Vite)

Open a new terminal window and navigate to the `frontend/` directory:

1. Navigate to frontend:
   ```bash
   cd frontend
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```

3. Start Vite development server:
   ```bash
   npm run dev
   ```
   > Frontend application accessible at `http://localhost:3000`

---

## Step 4: Verify Local Setup

Open your browser to `http://localhost:3000`. You should see the **Resume ATS Analysis System** homepage displaying the custom logo emblem, metric stat counters, and top tracked competencies table.
