# Resume ATS Analysis System – Technical Project Documentation

## 1. Executive Summary

The **Resume ATS Analysis System** is a production-grade, full-stack web application designed to automatically evaluate, score, and analyze job applicant resumes against target Job Descriptions (JDs). 

### 🛡️ AI-Free Guarantee & Philosophy
Unlike modern generative AI wrappers that rely on opaque non-deterministic Large Language Models (LLMs) like OpenAI GPT or Google Gemini, this system is built on **100% transparent statistical Machine Learning (ML) and Natural Language Processing (NLP)** algorithms. Every score, metric, and recommendation is calculated using deterministic formulas, TF-IDF vectorization, Cosine Similarity, and NLTK text normalization.

---

## 2. System Architecture

The application adopts a decoupled Client-Server architecture:
- **Frontend Layer**: Built using **React 18** and **Vite**, featuring a responsive **Glassmorphism CSS Design System**, dynamic progress gauges, interactive tabbed dashboards, and real-time history management.
- **Backend Service Layer**: Powered by **Django 5.x** and **Django REST Framework (DRF)**, handling file persistence, payload validation, and request routing.
- **Machine Learning & NLP Engine**: A custom Python module (`backend/ml`) containing dedicated text parsers, NLTK preprocessing pipelines, Scikit-learn TF-IDF vectorizers, mathematical cosine similarity calculators, and rule-based recommendation generators.
- **Database Layer**: **SQLite3**, configured with Django ORM to store uploaded resumes, job descriptions, detailed match breakdowns, and evaluation logs.

```mermaid
graph TD
    User([User / Applicant]) -->|Uploads Resume / JD| ReactApp[Frontend: React + Vite]
    ReactApp -->|REST API Requests| DjangoAPI[Backend: Django REST Framework]
    
    subgraph Machine Learning & NLP Engine
        DjangoAPI -->|Raw Texts| Parser[Document Parser - PyPDF / docx]
        Parser --> Preprocessing[NLTK Text Preprocessing & Lemmatization]
        Preprocessing --> SkillExtractor[Categorized Skill Taxonomy Engine]
        Preprocessing --> TFIDF[Scikit-learn TF-IDF Vectorizer & N-Grams]
        
        SkillExtractor --> SimilarityEngine[Cosine Similarity & Overlap Matrix]
        TFIDF --> SimilarityEngine
        
        SimilarityEngine --> ScoringEngine[Weighted ATS Scoring Engine]
        ScoringEngine --> RuleEngine[Rule-Based Priority Recommendation Engine]
    end
    
    RuleEngine --> DB[(SQLite3 Database)]
    DB --> DjangoAPI
    DjangoAPI -->|JSON Response| ReactApp
    ReactApp -->|Renders Visual Dashboard| User
```

---

## 3. Technology Stack & Dependencies

### Backend & Machine Learning Stack
- **Python 3.10+**
- **Django 5.0+** & **Django REST Framework**: Framework for REST API development.
- **`pypdf` & `python-docx`**: Native document parsing for `.pdf` and `.docx` formats.
- **`scikit-learn`**: TF-IDF Matrix generation (`TfidfVectorizer`), N-grams, and sublinear term frequency calculations.
- **`nltk` (Natural Language Toolkit)**: Tokenization, stop-word removal, and `WordNetLemmatizer`.
- **`numpy` & `pandas`**: High-performance mathematical matrix operations and array processing.
- **`django-cors-headers`**: Cross-Origin Resource Sharing handling for React frontend.

### Frontend Stack
- **React.js 18**: Modern component-based web UI framework.
- **Vite 5**: High-performance build tool and dev server.
- **Lucide React**: Vector iconography library.
- **Vanilla CSS3**: Custom-crafted glassmorphism design system (`index.css`), eliminating heavy external CSS frameworks.

---

## 4. Machine Learning & NLP Pipeline Details

The backend ML pipeline (`backend/ml`) processes unstructured resume and job description text through 7 sequential stages:

```
Unstructured Input (PDF/DOCX/Text)
       │
       ▼
1. Document Parsing (pypdf / python-docx)
       │
       ▼
2. NLP Preprocessing (Lowercasing, Regex Clean, Tokenize, Stop-words, Lemmatization)
       │
       ├─────────────────────────────────────────┐
       ▼                                         ▼
3. Skill Taxonomy Extraction             4. TF-IDF N-Gram Vectorization
   (150+ categorized skills & aliases)      (Unigram + Bigram matrix)
       │                                         │
       ├─────────────────────────────────────────┘
       ▼
5. Cosine Similarity & Overlap Computation
       │
       ▼
6. Multi-Factor Weighted ATS Scoring (0–100%)
       │
       ▼
7. Priority-coded Recommendation Engine (High / Medium / Low)
```

### Stage 1: Document Parsing (`ml/parser.py`)
- Extracts raw text stream from `.pdf` files using `pypdf.PdfReader` page iterator.
- Extracts paragraph and table text from `.docx` files using `docx.Document`.
- Normalizes unicode whitespace and removes null bytes.

### Stage 2: NLP Preprocessing & Lemmatization (`ml/preprocessing.py`)
- **Cleaning**: Converts text to lowercase, strips URLs, email addresses, phone numbers, and non-alphanumeric punctuation.
- **Tokenization**: Uses `nltk.word_tokenize` to split text into discrete semantic units.
- **Stop-word Removal**: Filters out common English stop-words (`is`, `the`, `and`, `at`, etc.) using NLTK's `stopwords` corpus.
- **Lemmatization**: Applies NLTK's `WordNetLemmatizer` to reduce verbs and nouns to their dictionary root form (e.g., `"developing"` $\rightarrow$ `"develop"`, `"databases"` $\rightarrow$ `"database"`).
- **Section Detection**: Scans raw resume for key structural headers using regex patterns:
  - *Contact / Personal Info*
  - *Summary / Objective*
  - *Work Experience / Employment*
  - *Education / Academic Background*
  - *Skills / Competencies*
  - *Projects / Portfolio*
  - *Certifications / Licenses*

### Stage 3: Skill Taxonomy & Alias Mapping (`ml/skills_taxonomy.py`)
Maintains a categorized database of 150+ industry technical and soft skills, complete with alias resolution:
- **Categories**: Languages, Frameworks/Libraries, Databases, Cloud & DevOps, ML/AI & Data Science, Web & Tools, Soft Skills.
- **Alias Resolution**: Automatically maps variations (e.g., `"js"` $\rightarrow$ `"javascript"`, `"reactjs"` $\rightarrow$ `"react"`, `"aws"` $\rightarrow$ `"amazon web services"`, `"k8s"` $\rightarrow$ `"kubernetes"`) to canonical skill names before matching.

### Stage 4: TF-IDF Vectorization & N-Grams (`ml/feature_extraction.py`)
- Vectorizes preprocessed resume and job texts using Scikit-learn's `TfidfVectorizer`:
  - **Parameters**: `ngram_range=(1, 2)`, `sublinear_tf=True`, `min_df=1`.
  - Captures both single keywords (`python`, `django`) and two-word phrases (`machine learning`, `rest api`, `unit testing`).
- Extracts top 20 weighted keywords from the job description to calculate keyword coverage percentage.

### Stage 5: Cosine Similarity Computation (`ml/similarity.py`)
Computes the geometric cosine angle between the resume TF-IDF vector $\vec{R}$ and job description TF-IDF vector $\vec{J}$:

$$\text{Cosine Similarity}(\vec{R}, \vec{J}) = \frac{\vec{R} \cdot \vec{J}}{\|\vec{R}\| \|\vec{J}\|} = \frac{\sum_{i=1}^{n} R_i J_i}{\sqrt{\sum_{i=1}^{n} R_i^2} \sqrt{\sum_{i=1}^{n} J_i^2}}$$

The raw cosine score (ranging from 0.0 to 1.0) is converted to a percentage scale (0–100%).

### Stage 6: Weighted ATS Scoring Calculation (`ml/scoring.py`)
The overall ATS score combines four core dimensions into a weighted score:

$$\text{ATS Score} = (0.35 \times \text{Cosine Sim \%}) + (0.35 \times \text{Skill Match \%}) + (0.20 \times \text{Keyword Coverage \%}) + (0.10 \times \text{Completeness \%})$$

#### Rating Tiers
| Tier | Score Range | Badge Style | Primary Color |
| :--- | :--- | :--- | :--- |
| **Excellent Match** | $85\% - 100\%$ | Success | `#10B981` (Emerald Green) |
| **Good Match** | $70\% - 84\%$ | Info | `#3B82F6` (Royal Blue) |
| **Moderate Match** | $50\% - 69\%$ | Warning | `#F59E0B` (Amber) |
| **Needs Improvement** | $0\% - 49\%$ | Danger | `#EF4444` (Crimson Red) |

### Stage 7: Priority-Coded Recommendation Engine (`ml/rule_engine.py`)
Evaluates the outputs of stages 1–6 against predefined heuristics to generate actionable suggestions categorized into three urgency levels:
1. **High Priority (Critical)**:
   - Missing core required skills identified in Job Description.
   - Low Cosine Similarity ($<50\%$).
   - Omission of critical resume sections (*Work Experience* or *Skills*).
2. **Medium Priority**:
   - Word count calibration issues (Resume total words $<300$ or $>1000$).
   - Missing TF-IDF keywords ($>30\%$ keyword gap).
   - Missing secondary sections (*Education*, *Projects*, *Summary*).
3. **Low Priority (Optimization)**:
   - Minor keyword optimizations.
   - Formatting polish recommendations.

---

## 5. Database Schema & Data Models

Managed via Django ORM in `backend/api/models.py`:

```mermaid
erDiagram
    Resume ||--o{ AnalysisResult : "evaluated in"
    
    Resume {
        int id PK
        string title
        file file_path "Nullable"
        text parsed_text
        int word_count
        datetime uploaded_at
    }

    JobDescription {
        int id PK
        string title
        string category
        text description_text
        datetime created_at
    }

    AnalysisResult {
        int id PK
        int resume_id FK "Nullable"
        string job_title
        text job_text
        int ats_score
        string match_tier
        string tier_color
        float cosine_similarity
        float skill_match
        float keyword_match
        int completeness
        int word_count
        json matched_skills
        json missing_skills
        json matched_keywords
        json missing_keywords
        json suggestions
        json detected_sections
        datetime created_at
    }
```

---

## 6. REST API Documentation

Base URL: `http://localhost:8000/api/`

### 1. Upload Resume
- **Endpoint**: `POST /api/upload-resume/`
- **Content-Type**: `multipart/form-data` or `application/json`
- **Request Parameters**:
  - `file`: (Optional) PDF/DOCX file object.
  - `text`: (Optional) Raw resume text string.
  - `title`: (Optional) Custom resume title string.
- **Success Response (201 Created)**:
  ```json
  {
    "id": 1,
    "title": "sample_resume.pdf",
    "parsed_text": "John Doe Fullstack Engineer Python React...",
    "word_count": 450,
    "uploaded_at": "2026-08-03T18:00:00Z"
  }
  ```

### 2. Run ATS Analysis
- **Endpoint**: `POST /api/analyze/`
- **Content-Type**: `application/json`
- **Payload**:
  ```json
  {
    "resume_id": 1,
    "job_title": "Senior Full Stack Engineer",
    "job_text": "We are seeking a Full Stack Engineer with Python, Django, React..."
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "id": 42,
    "job_title": "Senior Full Stack Engineer",
    "ats_score": 88,
    "match_tier": "Excellent Match",
    "tier_color": "#10B981",
    "cosine_similarity": 84.5,
    "skill_match": 92.0,
    "keyword_match": 85.0,
    "completeness": 100,
    "word_count": 450,
    "matched_skills": ["Python", "Django", "React", "PostgreSQL"],
    "missing_skills": ["Docker", "Kubernetes"],
    "matched_keywords": ["full stack", "engineer", "django rest"],
    "missing_keywords": ["ci/cd", "aws lambda"],
    "suggestions": [
      {
        "priority": "high",
        "category": "Skills Match",
        "message": "Add missing key skills: Docker, Kubernetes."
      }
    ],
    "detected_sections": {
      "Contact Info": true,
      "Experience": true,
      "Education": true,
      "Skills": true
    },
    "created_at": "2026-08-03T18:05:00Z"
  }
  ```

### 3. Retrieve Sample Job Descriptions
- **Endpoint**: `GET /api/sample-jobs/`
- **Success Response (200 OK)**: Returns list of predefined job roles (Senior Fullstack Developer, Data Scientist & ML Engineer, DevOps Engineer, Frontend React Developer).

### 4. Fetch Evaluation History
- **Endpoint**: `GET /api/history/`
- **Success Response (200 OK)**: Array of past 30 `AnalysisResult` records sorted by newest first.

### 5. Delete History Record
- **Endpoint**: `DELETE /api/history/<id>/`
- **Success Response (204 No Content)**.

---

## 7. Frontend Application Architecture

The user interface is structured cleanly across reusable components and views:

```
frontend/src/
├── components/
│   ├── Navbar.jsx              # Navigation header with brand identity & links
│   └── ResultsDashboard.jsx    # Comprehensive interactive scorecard & tabbed breakdown
├── pages/
│   ├── Home.jsx                # Landing page with feature highlights & hero section
│   ├── Analyzer.jsx            # Multi-step resume analysis portal (Upload, Select JD, Analyze)
│   ├── History.jsx             # Saved evaluations table with view modal & delete controls
│   └── About.jsx               # Deep-dive breakdown of ML algorithms vs Generative AI
├── App.jsx                     # Top-level client-side routing & page orchestration
├── main.jsx                    # React root renderer
└── index.css                   # Comprehensive Glassmorphism dark mode stylesheet
```

---

## 8. Installation & Setup Guide

### Prerequisites
- **Python**: Version 3.10 or higher
- **Node.js**: Version 18.0 or higher
- **npm**: Package manager for React

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create Python virtual environment (Optional but recommended)
python -m venv venv
# Activate on Windows:
venv\Scripts\activate
# Activate on macOS/Linux:
source venv/bin/activate

# Install required Python packages
pip install -r ../requirements.txt

# Download required NLTK corpus datasets (Automated on first run, or run manually):
python -c "import nltk; nltk.download('stopwords'); nltk.download('wordnet'); nltk.download('punkt'); nltk.download('punkt_tab')"

# Run database migrations
python manage.py migrate

# Start Django development server
python manage.py runserver
```
*Backend runs on `http://127.0.0.1:8000`.*

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install Node modules
npm install

# Start Vite dev server
npm run dev
```
*Frontend app runs on `http://localhost:3000`.*

---

## 9. Verification & Pipeline Testing

An automated verification script is included at the root of the project to validate the ML engine independently of the Django API or React frontend:

```bash
# Run ML Pipeline test suite from project root
python test_ml_pipeline.py
```

### Verification Output Sample
```
==================================================
        Resume ATS Machine Learning Engine
               Pipeline Test Suite
==================================================
[1] Document Text Preprocessing... SUCCESS
[2] Section Identification... SUCCESS (100% Score)
[3] Categorized Skill Extraction... SUCCESS (Matched: 8, Missing: 2)
[4] TF-IDF Keyword Extraction... SUCCESS
[5] Cosine Similarity Vectorization... SUCCESS (Cosine Sim: 82.4%)
[6] Multi-Factor ATS Scoring... SUCCESS (ATS Score: 87%)
[7] Priority Recommendation Generation... SUCCESS (3 Suggestions generated)
==================================================
ALL ML PIPELINE MODULES VERIFIED SUCCESSFULLY.
==================================================
```

---

## 10. Summary & Future Scope

### Key Highlights
- **100% Deterministic & Explainable**: Complete transparency into how scores are derived without AI hallucinations.
- **High Performance**: Complete evaluation cycle executes in $<200\text{ms}$.
- **Comprehensive Analysis**: Evaluates structural completeness, skill overlap, TF-IDF n-gram matches, and cosine similarity.

### Future Scope Recommendations
1. **Multi-Language Support**: Extend NLTK stop-words and skill taxonomies to support non-English resumes.
2. **Export to PDF/DOCX**: Add report export capabilities allowing job seekers to download detailed improvement roadmaps as PDF files.
3. **Automated Resume Tailoring**: Highlight exact text spans within original resumes that require keywords insertion.
