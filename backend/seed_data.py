import os
import sys

# Ensure Django settings loaded
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'resumeats.settings')

import django
django.setup()

from api.models import Resume, AnalysisResult
from ml.predictor import analyze_resume

def seed():
    print("Seeding database with demo data...")
    
    # 1. Software Engineer Demo Data
    resume_sw_text = """Alex Morgan
Software Engineer
Email: alex.morgan@email.com | Phone: (555) 234-5678 | San Francisco, CA
LinkedIn: linkedin.com/in/alexmorgan-dev | GitHub: github.com/alexmorgan-dev

PROFESSIONAL SUMMARY
Results-driven Full Stack Software Engineer with 4 years of experience designing and deploying web applications using Python, Django, React, SQL, and REST APIs. Skilled in PostgreSQL database optimization and unit testing.

TECHNICAL SKILLS
- Programming Languages: Python, JavaScript, SQL, HTML5, CSS3
- Frontend: React.js, Redux, HTML, CSS, Bootstrap
- Backend: Django, Django REST Framework, Flask, REST API
- Databases: PostgreSQL, SQLite, MySQL
- DevOps & Tools: Git, GitHub, Docker, Postman, Linux

WORK EXPERIENCE
Full Stack Developer | NexaTech Solutions | June 2022 – Present
- Built RESTful APIs using Django REST Framework for web applications.
- Created dynamic user interface components in React.js.
- Optimized PostgreSQL database queries, reducing average response latency by 35%.
- Participated in Agile Scrum ceremonies and code reviews.

Junior Python Developer | CloudByte Software | 2020 – 2022
- Developed internal tools with Python and Flask.
- Created automated unit tests achieving 85% test coverage.

EDUCATION
Bachelor of Science in Computer Science | UC Berkeley | 2016 – 2020
"""

    job_sw_title = "Full Stack Software Engineer (Python / React)"
    job_sw_text = """Software Engineer

We are seeking a Full Stack Software Engineer to build scalable web applications.

Requirements:
- 3+ years experience with Python, Django, and Django REST Framework.
- Strong proficiency in React.js, JavaScript, HTML5, and CSS3.
- Hands-on experience with PostgreSQL, SQL database optimization, and REST APIs.
- Familiarity with Git, Agile development, unit testing, and Docker.
"""

    # 2. Data Analyst Demo Data
    resume_da_text = """David Chen
Data Analyst
Email: david.chen@email.com | Phone: (555) 456-7890 | New York, NY
LinkedIn: linkedin.com/in/davidchen-data | GitHub: github.com/davidchen-data

PROFESSIONAL SUMMARY
Detail-oriented Data Analyst with 3 years of experience transforming complex datasets into business insights. Proficient in SQL, Python, Pandas, NumPy, Tableau, and statistical modeling.

TECHNICAL SKILLS
- Languages: SQL, Python, R
- Data Analysis & Science: Pandas, NumPy, SciPy, Data Visualization, ETL
- BI Tools: Tableau, Power BI, Excel (Pivot Tables, VLOOKUP)
- Databases: PostgreSQL, MySQL, Snowflake
- Concepts: A/B Testing, Hypothesis Testing, Predictive Modeling, Statistics

WORK EXPERIENCE
Data Analyst | DataMetrics Inc. | 2021 – Present
- Extracted and cleaned multi-gigabyte datasets using SQL joins, window functions, and Python Pandas.
- Built interactive Tableau dashboards for executive leadership, tracking core sales KPIs.
- Performed statistical hypothesis testing and A/B test analysis for product launches.

EDUCATION
Bachelor of Science in Statistics & Data Science | NYU | 2017 – 2021
"""

    job_da_title = "Senior Data Analyst"
    job_da_text = """Data Analyst

Key Responsibilities:
- Perform data analysis, ETL processing, and statistical modeling using SQL and Python.
- Create executive dashboards in Tableau or Power BI.
- Analyze key business metrics and present data visualizations to stakeholders.

Requirements:
- 3+ years of data analyst experience.
- Expert SQL skills (Joins, CTEs, Window Functions).
- Proficiency in Python (Pandas, NumPy) and data visualization tools (Tableau).
- Strong statistical analysis and problem-solving abilities.
"""

    # Clear existing demo records if any
    AnalysisResult.objects.all().delete()
    Resume.objects.all().delete()

    # Create Resume 1 & Analysis 1
    r1 = Resume.objects.create(
        title="Alex Morgan - Software Engineer.pdf",
        parsed_text=resume_sw_text,
        word_count=len(resume_sw_text.split())
    )
    res1_analysis = analyze_resume(resume_sw_text, job_sw_text)
    b1 = res1_analysis["breakdown"]
    AnalysisResult.objects.create(
        resume=r1,
        job_title=job_sw_title,
        job_text=job_sw_text,
        ats_score=res1_analysis["ats_score"],
        match_tier=res1_analysis["match_tier"],
        tier_color=res1_analysis["tier_color"],
        cosine_similarity=b1["cosine_similarity"],
        skill_match=b1["skill_match"],
        keyword_match=b1["keyword_match"],
        completeness=b1["completeness"],
        word_count=b1["word_count"],
        matched_skills=res1_analysis["matched_skills"],
        missing_skills=res1_analysis["missing_skills"],
        matched_keywords=res1_analysis["matched_keywords"],
        missing_keywords=res1_analysis["missing_keywords"],
        suggestions=res1_analysis["suggestions"],
        detected_sections=res1_analysis["detected_sections"]
    )

    # Create Resume 2 & Analysis 2
    r2 = Resume.objects.create(
        title="David Chen - Data Analyst.pdf",
        parsed_text=resume_da_text,
        word_count=len(resume_da_text.split())
    )
    res2_analysis = analyze_resume(resume_da_text, job_da_text)
    b2 = res2_analysis["breakdown"]
    AnalysisResult.objects.create(
        resume=r2,
        job_title=job_da_title,
        job_text=job_da_text,
        ats_score=res2_analysis["ats_score"],
        match_tier=res2_analysis["match_tier"],
        tier_color=res2_analysis["tier_color"],
        cosine_similarity=b2["cosine_similarity"],
        skill_match=b2["skill_match"],
        keyword_match=b2["keyword_match"],
        completeness=b2["completeness"],
        word_count=b2["word_count"],
        matched_skills=res2_analysis["matched_skills"],
        missing_skills=res2_analysis["missing_skills"],
        matched_keywords=res2_analysis["matched_keywords"],
        missing_keywords=res2_analysis["missing_keywords"],
        suggestions=res2_analysis["suggestions"],
        detected_sections=res2_analysis["detected_sections"]
    )

    print("Demo data seeded successfully into SQLite database!")

if __name__ == '__main__':
    seed()
