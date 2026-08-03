# REST API Endpoint Reference

This document provides the complete API specification for the Django REST Framework backend service.

---

## Base URL
All API routes are prefixed with:
```http
http://127.0.0.1:8000/api/
```

---

## Endpoints

### 1. Upload Resume
Uploads a candidate resume file (PDF, DOCX, or TXT) and extracts raw text.

- **Method**: `POST`
- **Path**: `/api/upload-resume/`
- **Content-Type**: `multipart/form-data`

#### Request Parameters
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `file` | File | Yes | Document file (`.pdf`, `.docx`, `.txt`) |
| `title` | String | No | Optional label for the resume |

#### Response (201 Created)
```json
{
  "id": 1,
  "title": "sample_resume.pdf",
  "file": "/media/resumes/sample_resume.pdf",
  "parsed_text": "Experienced Senior Full Stack Software Engineer skilled in Python...",
  "word_count": 482,
  "uploaded_at": "2026-08-03T12:00:00Z"
}
```

---

### 2. Analyze Resume vs Job Description
Runs the 7-stage ML pipeline to evaluate a resume against a target job description.

- **Method**: `POST`
- **Path**: `/api/analyze/`
- **Content-Type**: `application/json`

#### Request Body
```json
{
  "resume_text": "Full Stack Engineer with 5 years experience in Python, Django, React...",
  "job_text": "Looking for a Senior Software Engineer with Python, Django, Docker, AWS...",
  "job_title": "Senior Full Stack Engineer"
}
```

#### Response (200 OK)
```json
{
  "ats_score": 88.5,
  "match_tier": "Strong Match",
  "tier_color": "#0ECB81",
  "cosine_similarity": 82.4,
  "skill_match": 90.0,
  "keyword_match": 85.0,
  "completeness": 100.0,
  "word_count": 482,
  "matched_skills": ["Python", "Django", "React", "Docker", "AWS"],
  "missing_skills": ["Kubernetes", "GraphQL"],
  "matched_keywords": ["python", "django", "react", "full stack", "software engineer"],
  "missing_keywords": ["kubernetes", "ci cd"],
  "suggestions": [
    {
      "type": "Skill Gap",
      "priority": "High",
      "title": "Missing Core Requirement: Kubernetes",
      "description": "The job description mentions 'Kubernetes' which was not detected in your resume.",
      "action": "Include relevant project experience or coursework involving Kubernetes."
    }
  ],
  "detected_sections": {
    "summary": true,
    "experience": true,
    "education": true,
    "skills": true,
    "projects": true
  }
}
```

---

### 3. Fetch Sample Job Templates
Retrieves pre-loaded job description templates for quick user testing.

- **Method**: `GET`
- **Path**: `/api/sample-jobs/`

#### Response (200 OK)
```json
[
  {
    "id": 1,
    "title": "Senior Full Stack Engineer",
    "category": "Software Engineering",
    "description_text": "We are seeking a Senior Full Stack Engineer...",
    "created_at": "2026-08-03T10:00:00Z"
  }
]
```

---

### 4. Fetch Evaluation History Logs
Retrieves all past resume scan evaluation records stored in the SQLite database.

- **Method**: `GET`
- **Path**: `/api/history/`

#### Response (200 OK)
```json
[
  {
    "id": 12,
    "job_title": "Senior Full Stack Engineer",
    "ats_score": 88.5,
    "match_tier": "Strong Match",
    "created_at": "2026-08-03T12:30:00Z",
    "matched_skills": ["Python", "Django", "React"],
    "missing_skills": ["Kubernetes"],
    "detected_sections": {
      "experience": true,
      "skills": true
    }
  }
]
```

---

### 5. Delete History Record
Deletes a single scan evaluation record by ID.

- **Method**: `DELETE`
- **Path**: `/api/history/<id>/`

#### Response (204 No Content)
