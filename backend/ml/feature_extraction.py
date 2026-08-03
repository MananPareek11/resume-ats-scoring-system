import re
from sklearn.feature_extraction.text import TfidfVectorizer
from .skills_taxonomy import SKILL_TAXONOMY, SKILL_ALIASES, get_all_skills

def extract_skills(raw_text):
    """
    Extracts technical and soft skills from raw text using boundary-aware regex matching
    against the skills taxonomy and alias mappings.
    Returns:
      - matched_by_category: dict mapping category -> list of matched skills
      - all_extracted_skills: list of standardized matched skill strings
    """
    if not raw_text:
        return {}, []

    text_lower = raw_text.lower()
    matched_skills = set()
    category_matches = {}

    # Extract all candidate skills from taxonomy
    all_taxonomy_skills = get_all_skills()

    for category, skill_list in SKILL_TAXONOMY.items():
        cat_matches = set()
        for skill in skill_list:
            skill_norm = skill.lower()
            # Escape skill for regex (handling c++, c#, .net etc)
            escaped = re.escape(skill_norm)
            pattern = r'(?:\b|_)' + escaped + r'(?:\b|_)'
            
            if re.search(pattern, text_lower):
                std_skill = SKILL_ALIASES.get(skill_norm, skill_norm).title()
                matched_skills.add(std_skill)
                cat_matches.add(std_skill)
                
        if cat_matches:
            category_matches[category] = sorted(list(cat_matches))

    # Also check alias list explicitly
    for alias, std_name in SKILL_ALIASES.items():
        escaped = re.escape(alias)
        pattern = r'(?:\b|_)' + escaped + r'(?:\b|_)'
        if re.search(pattern, text_lower):
            matched_skills.add(std_name.title())

    return category_matches, sorted(list(matched_skills))

def extract_top_keywords(text, top_n=25):
    """
    Extracts top N significant keywords/keyphrases using TF-IDF n-grams (1-gram to 2-gram).
    """
    if not text or not text.strip():
        return []

    try:
        vectorizer = TfidfVectorizer(ngram_range=(1, 2), max_features=100, stop_words='english')
        tfidf_matrix = vectorizer.fit_transform([text])
        feature_names = vectorizer.get_feature_names_out()
        scores = tfidf_matrix.toarray()[0]
        
        # Zip features with scores and sort descending
        keyword_scores = sorted(zip(feature_names, scores), key=lambda x: x[1], reverse=True)
        top_keywords = [kw for kw, score in keyword_scores[:top_n] if score > 0]
        return top_keywords
    except Exception as e:
        print(f"Error extracting keywords: {e}")
        # Fallback split
        words = set(re.findall(r'\b[a-z]{3,}\b', text.lower()))
        return list(words)[:top_n]

def get_tfidf_vectors(resume_text, job_text):
    """
    Converts preprocessed resume and job description texts into TF-IDF vector representations.
    Returns vectorizer instance, resume vector, and job vector.
    """
    vectorizer = TfidfVectorizer(ngram_range=(1, 2), min_df=1, sublinear_tf=True)
    matrix = vectorizer.fit_transform([resume_text, job_text])
    resume_vector = matrix[0]
    job_vector = matrix[1]
    return vectorizer, resume_vector, job_vector
