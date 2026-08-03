import sys
import os

# Add backend directory to sys.path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "backend"))

from ml.predictor import analyze_resume

sample_resume = """
John Doe
Software Engineer
Email: john.doe@example.com | Phone: (555) 123-4567 | GitHub: github.com/johndoe | LinkedIn: linkedin.com/in/johndoe

SUMMARY
Versatile Software Engineer with 4 years of experience building scalable web applications using Python, Django, React, and PostgreSQL. Experienced in RESTful API development, unit testing, and Agile methodologies.

TECHNICAL SKILLS
- Programming Languages: Python, JavaScript, SQL, HTML, CSS
- Frameworks & Libraries: Django, Django REST Framework, React, Redux
- Databases: PostgreSQL, SQLite
- Developer Tools: Git, GitHub, Postman, VS Code, Linux

WORK EXPERIENCE
Full Stack Developer | TechSolutions Inc. | 2022 - Present
- Designed and implemented RESTful APIs using Django REST Framework for e-commerce clients.
- Developed dynamic responsive frontend dashboards with React and Redux, improving load speeds by 25%.
- Optimized PostgreSQL database queries, reducing average response latency by 40%.
- Participated in daily Agile Scrum standups and code reviews.

Junior Python Developer | CodeCraft Studio | 2020 - 2022
- Maintained backend microservices built with Python and Flask.
- Wrote automated unit tests achieving 85% test coverage.

EDUCATION
Bachelor of Science in Computer Science | State University | 2016 - 2020
"""

sample_job = """
Senior Full Stack Engineer
We are seeking a Senior Full Stack Engineer to join our cloud platform team.

Requirements:
- 3+ years of professional experience with Python and Django.
- Strong proficiency in React, TypeScript, and modern CSS (Tailwind).
- Experience designing and scaling RESTful APIs and PostgreSQL databases.
- Hands-on experience with Docker, AWS (EC2, S3), and Kubernetes for CI/CD deployment.
- Familiarity with Git, Agile Scrum, and unit testing.

Nice to have:
- Experience with Redis caching and GraphQL.
"""

result = analyze_resume(sample_resume, sample_job)

print("=== ML ANALYSIS RESULTS ===")
print(f"ATS Score: {result['ats_score']}% ({result['match_tier']})")
print(f"Breakdown: {result['breakdown']}")
print(f"Matched Skills ({len(result['matched_skills'])}): {result['matched_skills']}")
print(f"Missing Skills ({len(result['missing_skills'])}): {result['missing_skills']}")
print(f"Matched Keywords: {result['matched_keywords']}")
print(f"Missing Keywords: {result['missing_keywords']}")
print("\nSuggestions:")
for idx, sug in enumerate(result['suggestions'], 1):
    print(f"  {idx}. [{sug['priority']}] {sug['title']}")
    print(f"     Action: {sug['action']}")
