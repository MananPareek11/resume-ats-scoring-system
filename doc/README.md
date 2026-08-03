# Technical Documentation Hub

> [!NOTE]
> This directory is the single source of truth for all technical, architectural, and algorithmic documentation for the **Resume ATS Analysis System**. It is organized according to the **Diátaxis Documentation Framework**, separating content by the distinct user and developer needs it fulfills.

---

## Table of Contents

1. [Diátaxis Framework Overview](#1-diátaxis-framework-overview)
2. [Directory Structure](#2-directory-structure)
3. [Documentation Matrix](#3-documentation-matrix)
4. [Document Index](#4-document-index)
   - [Explanation/](#explanation)
   - [Reference/](#reference)
   - [Tutorials/](#tutorials)
   - [How-To/](#how-to)

---

## 1. Diátaxis Framework Overview

The **Diátaxis framework** solves documentation ambiguity by categorizing technical content along two axes:
- **Learning-oriented vs. Task-oriented**
- **Practical vs. Theoretical**

```
                  PRACTICAL
                     │
     Tutorials       │      How-To Guides
   (Learning-based)  │   (Task-oriented)
                     │
LEARNING ────────────┼──────────── WORK
                     │
    Explanation      │       Reference
  (Understanding)    │   (Information-oriented)
                     │
                 THEORETICAL
```

- **Tutorials**: Step-by-step learning paths for newcomers to run their first resume scan.
- **How-To Guides**: Practical recipes for specific tasks (e.g., adding custom skills to taxonomy, running verification scripts).
- **Explanation**: Conceptual deep-dives into system architecture, mathematical formulas, and the zero-AI policy.
- **Reference**: Exact technical specifications for API endpoints, database schemas, and skill taxonomy definitions.

---

## 2. Directory Structure

```
doc/
├── README.md                                 # Documentation Index (This file)
├── explanation/
│   ├── 01-architecture-overview.md           # System architecture, component layers, data flows
│   ├── 02-ml-nlp-pipeline.md                # 7-Stage statistical ML pipeline & mathematical scoring formulas
│   └── 03-zero-ai-compliance.md             # Deterministic NLP policy & zero-generative AI design
├── reference/
│   ├── 01-api-endpoints.md                  # Django REST Framework API endpoint specifications
│   ├── 02-database-schema.md                # SQLite database models, ER diagrams & JSON fields
│   └── 03-skills-taxonomy-reference.md      # Skill taxonomy categories, alias mappings & regex rules
├── tutorials/
│   ├── 01-quickstart-guide.md               # Setting up local dev environment (React + Django)
│   └── 02-sample-evaluation-walkthrough.md  # Step-by-step resume scan walkthrough
└── how-to/
    ├── 01-add-custom-skills.md              # Expanding skills taxonomy and alias dictionaries
    ├── 02-run-verification-tests.md         # Running ML pipeline test suite (test_ml_pipeline.py)
    └── 03-production-deployment.md          # Building Vite frontend bundle & production server setup
```

---

## 3. Documentation Matrix

| Folder | Target Audience | Primary Focus | Content Type |
| :--- | :--- | :--- | :--- |
| **`explanation/`** | Architects, ML Engineers | Understanding *Why* and *How* the math works | Theoretical / Architecture |
| **`reference/`** | API Integrators, Developers | Finding exact specifications & schemas | Information / API Reference |
| **`tutorials/`** | New Developers, Evaluators | Getting started from scratch | Guided Learning |
| **`how-to/`** | Core Developers, Maintainers | Accomplishing specific maintenance tasks | Problem-Solving Recipes |

---

## 4. Document Index

### `explanation/`
- [01-architecture-overview.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/explanation/01-architecture-overview.md) — High-level system architecture, multi-layer decoupling, React frontend, Django REST API, and statistical ML engine.
- [02-ml-nlp-pipeline.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/explanation/02-ml-nlp-pipeline.md) — Deep dive into the 7-stage NLP pipeline: PDF/DOCX parsing, NLTK normalization, TF-IDF vectorization, Cosine similarity math, skill taxonomy matching, weighted ATS scoring, and rule engine logic.
- [03-zero-ai-compliance.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/explanation/03-zero-ai-compliance.md) — Architectural guarantee of 100% deterministic code with zero dependency on cloud LLMs (OpenAI, Gemini, Claude).

### `reference/`
- [01-api-endpoints.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/reference/01-api-endpoints.md) — Full REST API documentation including request/response payloads for `/api/upload-resume/`, `/api/analyze/`, `/api/sample-jobs/`, and `/api/history/`.
- [02-database-schema.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/reference/02-database-schema.md) — SQLite database schema definitions for `Resume`, `JobDescription`, and `AnalysisResult` Django models.
- [03-skills-taxonomy-reference.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/reference/03-skills-taxonomy-reference.md) — Comprehensive technical reference of all 150+ categorized skills, alias mappings, and regex word boundary patterns.

### `tutorials/`
- [01-quickstart-guide.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/tutorials/01-quickstart-guide.md) — Complete onboarding tutorial to install dependencies, migrate SQLite DB, seed sample data, and start Vite & Django dev servers.
- [02-sample-evaluation-walkthrough.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/tutorials/02-sample-evaluation-walkthrough.md) — End-to-end user walkthrough of executing a resume analysis using included sample datasets.

### `how-to/`
- [01-add-custom-skills.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/how-to/01-add-custom-skills.md) — Recipe for adding new skill categories, keywords, and normalizing alias variations.
- [02-run-verification-tests.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/how-to/02-run-verification-tests.md) — Step-by-step guide for executing `test_ml_pipeline.py` to verify ML model accuracy.
- [03-production-deployment.md](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/doc/how-to/03-production-deployment.md) — Guide for compiling Vite production assets and configuring Gunicorn/WSGI for production deployment.
