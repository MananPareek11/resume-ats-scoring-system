"""
Skills Taxonomy & Categorized Skill Patterns
Comprehensive catalog of technical skills, frameworks, tools, methodologies, and certifications.
Used for deterministic skill extraction without relying on Generative AI.
"""

SKILL_TAXONOMY = {
    "Programming Languages": [
        "python", "javascript", "typescript", "java", "c++", "c#", "c", "go", "golang",
        "rust", "ruby", "php", "sql", "r", "swift", "kotlin", "scala", "shell", "bash",
        "powershell", "dart", "perl", "haskell", "assembly"
    ],
    "Frontend Technologies": [
        "react", "react.js", "reactjs", "vue", "vue.js", "angular", "angularjs",
        "next.js", "nextjs", "nuxt", "svelte", "html", "html5", "css", "css3",
        "tailwind", "tailwindcss", "bootstrap", "sass", "scss", "redux", "zustand",
        "webpack", "vite", "babel", "jquery", "material-ui", "mui", "responsive design"
    ],
    "Backend Frameworks": [
        "django", "django rest framework", "drf", "flask", "fastapi", "express",
        "express.js", "node.js", "nodejs", "spring", "spring boot", "nest.js",
        "nestjs", "asp.net", ".net", "laravel", "ruby on rails", "rails", "gin", "fiber"
    ],
    "Databases & Caching": [
        "postgresql", "postgres", "mysql", "sqlite", "mongodb", "mongo", "redis",
        "elasticsearch", "cassandra", "dynamodb", "firebase", "firestore", "oracle",
        "sql server", "mssql", "mariadb", "neo4j", "sqlite3"
    ],
    "Cloud & DevOps": [
        "aws", "amazon web services", "azure", "gcp", "google cloud platform",
        "docker", "kubernetes", "k8s", "jenkins", "terraform", "ansible", "helm",
        "ci/cd", "github actions", "gitlab ci", "nginx", "apache", "linux", "unix",
        "serverless", "lambda", "cloudformation", "ec2", "s3"
    ],
    "Data Science & AI/ML": [
        "machine learning", "deep learning", "nlp", "natural language processing",
        "scikit-learn", "sklearn", "pandas", "numpy", "scipy", "nltk", "spacy",
        "tensorflow", "keras", "pytorch", "opencv", "matplotlib", "seaborn",
        "data analysis", "data visualization", "feature engineering", "tf-idf",
        "cosine similarity", "predictive modeling", "statistics", "data mining",
        "tableau", "power bi", "etl"
    ],
    "Developer Tools & Concepts": [
        "git", "github", "gitlab", "bitbucket", "rest", "restful api", "rest api",
        "graphql", "microservices", "agile", "scrum", "jira", "unit testing",
        "integration testing", "system design", "oop", "object oriented programming",
        "data structures", "algorithms", "design patterns", "postman", "swagger"
    ],
    "Soft Skills & Management": [
        "communication", "problem solving", "leadership", "teamwork", "collaboration",
        "time management", "critical thinking", "project management", "adaptability",
        "analytical skills", "troubleshooting", "cross-functional"
    ]
}

# Alias mapping for skill standardization
SKILL_ALIASES = {
    "js": "javascript",
    "ts": "typescript",
    "py": "python",
    "reactjs": "react",
    "vuejs": "vue",
    "nextjs": "next.js",
    "nodejs": "node.js",
    "expressjs": "express",
    "postgres": "postgresql",
    "mongo": "mongodb",
    "k8s": "kubernetes",
    "sklearn": "scikit-learn",
    "drf": "django rest framework",
    "amazon web services": "aws",
    "google cloud platform": "gcp",
    "natural language processing": "nlp"
}

def get_all_skills():
    """Flattens skill taxonomy into a single normalized set of skill strings."""
    all_skills = set()
    for category, skills in SKILL_TAXONOMY.items():
        for skill in skills:
            all_skills.add(skill.lower())
    return all_skills
