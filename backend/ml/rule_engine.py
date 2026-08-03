"""
Rule-Based Recommendation & Improvement Suggestions Engine.
Generates structured, practical guidance without using Generative AI or LLMs.
"""

def generate_suggestions(
    ats_score,
    cosine_sim,
    skill_match_pct,
    keyword_match_pct,
    matched_skills,
    missing_skills,
    matched_keywords,
    missing_keywords,
    completeness_data
):
    """
    Evaluates analysis metrics against heuristic rules to produce prioritized improvement recommendations.
    Returns list of recommendation objects: {category, priority, suggestion, actionable_tip}
    """
    suggestions = []
    
    # 1. Critical Missing Skills Rules
    if missing_skills:
        top_missing = missing_skills[:5]
        skills_str = ", ".join(top_missing)
        suggestions.append({
            "category": "Skills Gap",
            "priority": "High",
            "title": f"Add missing core technical skills ({len(missing_skills)} identified)",
            "description": f"The job description explicitly mentions skills that are missing from your resume: {skills_str}.",
            "action": f"If you have experience with any of these ({skills_str}), prominently list them in your Skills section."
        })

    # 2. Skill Match Ratio Rule
    if skill_match_pct < 60:
        suggestions.append({
            "category": "Skill Alignment",
            "priority": "High",
            "title": "Low Technical Skill Alignment",
            "description": f"Your resume currently matches only {skill_match_pct}% of the required technical skills for this position.",
            "action": "Reorganize your resume to highlight matching technical competencies near the top of your document."
        })

    # 3. Keyword Match & TF-IDF Coverage Rules
    if missing_keywords:
        top_kw = missing_keywords[:6]
        kw_str = ", ".join(top_kw)
        suggestions.append({
            "category": "Keyword Optimization",
            "priority": "Medium",
            "title": "Incorporate missing high-value ATS keywords",
            "description": f"Key phrases from the job posting are missing in your bullet points: {kw_str}.",
            "action": f"Naturally integrate keywords like '{top_kw[0]}' and '{top_kw[1] if len(top_kw)>1 else top_kw[0]}' into your project accomplishment statements."
        })

    if keyword_match_pct < 50:
        suggestions.append({
            "category": "Keyword Optimization",
            "priority": "Medium",
            "title": "Increase ATS Keyword Density",
            "description": "The textual terminology in your resume differs significantly from the vocabulary used in the job description.",
            "action": "Use exact phrasing from the job description (e.g., 'RESTful APIs' instead of 'building web services')."
        })

    # 4. Resume Structure & Section Completeness Rules
    sections = completeness_data.get("sections", {})
    missing_sections = [sec.replace("_", " ").title() for sec, present in sections.items() if not present]
    
    if missing_sections:
        suggestions.append({
            "category": "Resume Formatting",
            "priority": "High" if "Experience" in missing_sections or "Education" in missing_sections else "Medium",
            "title": f"Include missing standard sections: {', '.join(missing_sections)}",
            "description": f"ATS parsers look for standard section headings. Your resume appears to lack: {', '.join(missing_sections)}.",
            "action": "Use conventional headings like 'Work Experience', 'Education', 'Technical Skills', and 'Projects'."
        })

    # 5. Length & Word Count Check
    word_count = completeness_data.get("word_count", 0)
    if word_count < 250:
        suggestions.append({
            "category": "Content Volume",
            "priority": "High",
            "title": "Expand Resume Content & Achievement Details",
            "description": f"Your resume contains only {word_count} words. ATS systems favor resumes with detailed responsibility descriptions (400-800 words).",
            "action": "Elaborate on your key responsibilities, tools used, and measurable results achieved in previous roles."
        })
    elif word_count > 1200:
        suggestions.append({
            "category": "Content Volume",
            "priority": "Low",
            "title": "Consider Trimming Concise Bullet Points",
            "description": f"Your resume is lengthy ({word_count} words). High word count can lower overall TF-IDF keyword density.",
            "action": "Streamline descriptions to focus on relevant work experience from the past 5-7 years."
        })

    # 6. Low Cosine Similarity Rule
    if cosine_sim < 30.0:
        suggestions.append({
            "category": "Overall Context",
            "priority": "High",
            "title": "Tailor Resume Specifically to this Role",
            "description": f"Your overall textual similarity score is {cosine_sim}%. Your resume context differs broadly from the target role.",
            "action": "Revise the summary objective and accomplishment bullet points to closely match the role requirements."
        })

    # Ensure at least 3 positive/constructive suggestions exist
    if len(suggestions) < 3:
        suggestions.append({
            "category": "Best Practice",
            "priority": "Low",
            "title": "Quantify Achievements with Metrics & Key Results",
            "description": "Resumes with numerical metrics (e.g. 'Increased performance by 35%') perform significantly better in ATS candidate screening.",
            "action": "Add percentages, dollar amounts, team sizes, or efficiency metrics to your experience bullets."
        })
        suggestions.append({
            "category": "Formatting",
            "priority": "Low",
            "title": "Maintain Clean ATS-Friendly Typography",
            "description": "Avoid tables, columns, graphics, or non-standard fonts that disrupt traditional text extractors.",
            "action": "Use clean single-column bullet points with standard font families (Arial, Calibri, Inter)."
        })

    return suggestions
