# Skills Taxonomy Reference

This document provides a technical reference for the 150+ categorized skills, alias mappings, and regex word boundary patterns configured in `backend/ml/skills_taxonomy.py`.

---

## 1. Skill Categories & Tracked Competencies

The taxonomy groups technical competencies into 10 distinct industry domains:

### 1. Programming Languages (`Languages`)
`Python`, `JavaScript`, `TypeScript`, `Java`, `C++`, `C#`, `Go`, `Rust`, `Ruby`, `PHP`, `Swift`, `Kotlin`, `SQL`, `HTML`, `CSS`, `R`, `Scala`, `Shell`, `Bash`

### 2. Frameworks & Libraries (`Frameworks`)
`Django`, `Flask`, `FastAPI`, `React`, `React Native`, `Angular`, `Vue.js`, `Next.js`, `Node.js`, `Express`, `Spring Boot`, `ASP.NET`, `Laravel`, `TensorFlow`, `PyTorch`, `Scikit-Learn`, `Pandas`, `NumPy`

### 3. Databases & Storage (`Databases`)
`PostgreSQL`, `MySQL`, `SQLite`, `MongoDB`, `Redis`, `Cassandra`, `Elasticsearch`, `DynamoDB`, `Oracle`, `Microsoft SQL Server`, `Neo4j`

### 4. Cloud & DevOps (`Cloud/DevOps`)
`AWS`, `Azure`, `Google Cloud Platform` (GCP), `Docker`, `Kubernetes`, `Terraform`, `Ansible`, `Jenkins`, `GitHub Actions`, `CI/CD`, `Linux`, `Nginx`, `Apache`

### 5. Machine Learning & AI (`Machine Learning`)
`Natural Language Processing` (NLP), `Computer Vision`, `Deep Learning`, `Machine Learning`, `Data Science`, `Feature Engineering`, `Model Deployment`, `Scikit-Learn`, `NLTK`, `PyTorch`

### 6. Tools & Environments (`Tools`)
`Git`, `GitHub`, `GitLab`, `Jira`, `Confluence`, `Postman`, `VS Code`, `PyCharm`, `Jupyter Notebook`, `Webpack`, `Vite`

### 7. Web Technologies (`Web Technologies`)
`REST API`, `GraphQL`, `WebSockets`, `Microservices`, `Serverless`, `JSON`, `XML`, `OAuth`, `JWT`, `HTTPS`

### 8. Methodologies (`Methodologies`)
`Agile`, `Scrum`, `Kanban`, `Test-Driven Development` (TDD), `CI/CD`, `Object-Oriented Programming` (OOP), `Functional Programming`

### 9. Testing & Quality (`Testing`)
`PyTest`, `Jest`, `Unittest`, `Selenium`, `Cypress`, `Postman`, `Integration Testing`, `Unit Testing`

### 10. Soft Skills (`Soft Skills`)
`Problem Solving`, `Team Collaboration`, `Communication`, `Leadership`, `Project Management`, `Time Management`, `Adaptability`

---

## 2. Alias Mapping Dictionary (`SKILL_ALIASES`)

To ensure robust detection across variations in candidate resumes, the engine normalizes aliases to standard canonical titles:

```python
SKILL_ALIASES = {
    'js': 'JavaScript',
    'ts': 'TypeScript',
    'py': 'Python',
    'react.js': 'React',
    'reactjs': 'React',
    'vue': 'Vue.js',
    'vuejs': 'Vue.js',
    'node': 'Node.js',
    'nodejs': 'Node.js',
    'nextjs': 'Next.js',
    'django framework': 'Django',
    'postgres': 'PostgreSQL',
    'postgresql': 'PostgreSQL',
    'mongo': 'MongoDB',
    'k8s': 'Kubernetes',
    'gcp': 'Google Cloud Platform',
    'amazon web services': 'AWS',
    'aws cloud': 'AWS',
    'tf': 'TensorFlow',
    'ml': 'Machine Learning',
    'nlp': 'Natural Language Processing',
    'rest': 'REST API',
    'restful': 'REST API',
    'ci/cd': 'CI/CD',
    'tdd': 'Test-Driven Development',
    'oop': 'Object-Oriented Programming',
}
```

---

## 3. Regular Expression Word Boundary Matching

To prevent false positives (e.g., matching `"R"` inside `"React"` or `"C"` inside `"CSS"`), the engine compiles regex patterns with exact word boundaries:

$$\text{Regex Pattern} = \verb|(?:\b|_)| + \text{re.escape}(\text{skill}) + \verb|(?:\b|_)|$$

This guarantees that `"Go"` matches `"Proficient in Go programming"` but does **not** match `"Good"` or `"Algorithm"`.
