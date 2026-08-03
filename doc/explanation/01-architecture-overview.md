# System Architecture Overview

This document provides a conceptual and architectural deep dive into the **Resume ATS Analysis System**.

---

## 1. High-Level Architecture Diagram

The application is structured into four decoupled layers:
1. **Frontend Presentation Layer**: React 18, Vite, Lucide Icons, and Vanilla CSS design tokens.
2. **Backend API Layer**: Django 5 REST Framework handling requests, serialization, and database persistence.
3. **Machine Learning Engine**: Pure Python statistical NLP modules (Scikit-Learn, NLTK, Regex).
4. **Data Layer**: SQLite relational database.

```mermaid
graph TD
    User([User / Browser]) <-->|HTTP / REST| ReactApp["React 18 Frontend (Vite)"]
    
    subgraph Django Backend
        ReactApp <-->|JSON / Multipart API| DRF["Django REST Framework (views.py)"]
        DRF <-->|ORM Queries| SQLite[(SQLite Database)]
        DRF <-->|Function Invocations| MLEngine["ML & NLP Engine (backend/ml/)"]
    end
    
    subgraph ML Pipeline Sub-Modules
        MLEngine --> Parser["Document Parser (parser.py)"]
        MLEngine --> Preprocess["NLTK Normalizer (preprocessing.py)"]
        MLEngine --> FeatureExtract["TF-IDF & Taxonomy (feature_extraction.py)"]
        MLEngine --> Similarity["Cosine Vector Math (similarity.py)"]
        MLEngine --> RuleEngine["Rule-Based Engine (rule_engine.py)"]
        MLEngine --> Scoring["Multi-Factor Scoring (scoring.py)"]
    end
```

---

## 2. Component Decoupling & Responsibilities

### Frontend Layer (`frontend/`)
- Built with React 18 and Vite for fast development HMR and zero-dependency production bundling.
- Implements design tokens (`--primary: #FCD535`, `--canvas-dark: #0B0E11`, `--surface-card-dark: #1E2329`, `--trading-up: #0ECB81`, `--trading-down: #F6465D`).
- Component hierarchy:
  - `Navbar.jsx`: Top navigation header with mobile hamburger drawer and brand logo emblem.
  - `Home.jsx`: Landing dashboard with tabular stat callouts, competency table, and pipeline stages.
  - `Analyzer.jsx`: Interactive resume upload & job description analysis form.
  - `ResultsDashboard.jsx`: ATS compatibility score card, matched/missing skill pills, TF-IDF term density, and optimization directives.
  - `History.jsx`: Interactive evaluation log history retrieved from SQLite via DRF REST endpoints.
  - `About.jsx`: ML architecture and mathematical pipeline documentation.

### Backend Layer (`backend/api/`)
- Built on Django REST Framework (DRF).
- Endpoints expose RESTful JSON APIs for uploading resumes (`/api/upload-resume/`), triggering ATS evaluation (`/api/analyze/`), fetching sample job templates (`/api/sample-jobs/`), and managing history logs (`/api/history/`).
- Enforces request validation, error handling, and database serialization.

### Machine Learning Engine (`backend/ml/`)
- Fully encapsulated in `backend/ml/`.
- Entry point `analyze_resume(resume_text, job_text)` orchestrates text extraction, normalization, n-gram vectorization, spatial cosine similarity, skill taxonomy matching, weighted ATS score calculation, and rule-based directive generation.

### Database Layer (`backend/api/models.py`)
- SQLite database managed via Django ORM.
- Tables store resume uploads (`Resume`), job description templates (`JobDescription`), and computed evaluation scan results (`AnalysisResult`).
