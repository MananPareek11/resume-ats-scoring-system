"""
Predictor Pipeline - Master Entry point for Machine Learning ATS Resume Scoring.
"""

from .preprocessing import preprocess_text, detect_sections
from .feature_extraction import extract_skills, extract_top_keywords, get_tfidf_vectors
from .similarity import calculate_cosine_similarity
from .scoring import compute_ats_score, evaluate_match_tier
from .rule_engine import generate_suggestions

def analyze_resume(resume_text, job_text):
    """
    Main ML workflow:
    1. Text Preprocessing & Tokenization
    2. Section Detection & Completeness
    3. Skill Extraction & Overlap Analysis
    4. Keyword Matching via TF-IDF n-grams
    5. Cosine Similarity Matrix Computation
    6. ATS Score Calculation
    7. Rule-Based Improvement Suggestions Generation
    """
    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty or could not be extracted.")
    if not job_text or not job_text.strip():
        raise ValueError("Job description text is empty.")

    # Step 1: Preprocess texts
    resume_processed = preprocess_text(resume_text)
    job_processed = preprocess_text(job_text)

    # Step 2: Section completeness
    completeness_data = detect_sections(resume_text)

    # Step 3: Skill extraction & overlap
    resume_cat_skills, resume_skills_list = extract_skills(resume_text)
    job_cat_skills, job_skills_list = extract_skills(job_text)

    resume_skills_set = set([s.lower() for s in resume_skills_list])
    job_skills_set = set([s.lower() for s in job_skills_list])

    matched_skills_set = job_skills_set.intersection(resume_skills_set)
    missing_skills_set = job_skills_set - resume_skills_set

    # Convert back to capitalized display titles
    skill_title_map = {s.lower(): s for s in (resume_skills_list + job_skills_list)}
    matched_skills = [skill_title_map.get(s, s.title()) for s in sorted(list(matched_skills_set))]
    missing_skills = [skill_title_map.get(s, s.title()) for s in sorted(list(missing_skills_set))]

    if job_skills_set:
        skill_match_pct = round((len(matched_skills_set) / len(job_skills_set)) * 100, 2)
    else:
        skill_match_pct = 100.0 if resume_skills_set else 50.0

    # Step 4: Keyword matching via TF-IDF
    job_keywords = extract_top_keywords(job_processed, top_n=20)
    resume_words_set = set(resume_processed.split())
    
    matched_keywords = []
    missing_keywords = []

    for kw in job_keywords:
        # Check if phrase or word is present in preprocessed resume
        if kw in resume_processed:
            matched_keywords.append(kw)
        else:
            missing_keywords.append(kw)

    if job_keywords:
        keyword_match_pct = round((len(matched_keywords) / len(job_keywords)) * 100, 2)
    else:
        keyword_match_pct = 75.0

    # Step 5: TF-IDF & Cosine Similarity
    try:
        _, resume_vec, job_vec = get_tfidf_vectors(
            resume_processed if resume_processed else "resume",
            job_processed if job_processed else "job"
        )
        cosine_sim = calculate_cosine_similarity(resume_vec, job_vec)
    except Exception as e:
        print(f"TF-IDF vectorizer error: {e}")
        cosine_sim = skill_match_pct

    # Step 6: Compute final ATS score
    ats_score = compute_ats_score(
        cosine_sim=cosine_sim,
        skill_match_pct=skill_match_pct,
        keyword_match_pct=keyword_match_pct,
        completeness_pct=completeness_data["completeness_score"]
    )

    rating_tier = evaluate_match_tier(ats_score)

    # Step 7: Generate rule-based improvement suggestions
    suggestions = generate_suggestions(
        ats_score=ats_score,
        cosine_sim=cosine_sim,
        skill_match_pct=skill_match_pct,
        keyword_match_pct=keyword_match_pct,
        matched_skills=matched_skills,
        missing_skills=missing_skills,
        matched_keywords=matched_keywords,
        missing_keywords=missing_keywords,
        completeness_data=completeness_data
    )

    return {
        "ats_score": ats_score,
        "match_tier": rating_tier["tier"],
        "tier_color": rating_tier["color"],
        "breakdown": {
            "cosine_similarity": cosine_sim,
            "skill_match": skill_match_pct,
            "keyword_match": keyword_match_pct,
            "completeness": completeness_data["completeness_score"],
            "word_count": completeness_data["word_count"]
        },
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "all_resume_skills": resume_skills_list,
        "matched_keywords": matched_keywords,
        "missing_keywords": missing_keywords,
        "suggestions": suggestions,
        "detected_sections": completeness_data["sections"]
    }
