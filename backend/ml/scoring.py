"""
ATS Scoring Engine
Combines vector cosine similarity, skill overlap percentage, keyword density match,
and document section completeness into an overall 0-100 ATS Score.
"""

def compute_ats_score(cosine_sim, skill_match_pct, keyword_match_pct, completeness_pct):
    """
    Weighted ATS Score Calculation:
    - Cosine Similarity: 35%
    - Skill Match Rate: 35%
    - Keyword Coverage: 20%
    - Document Completeness: 10%

    Returns integer score between 0 and 100.
    """
    weighted_score = (
        (cosine_sim * 0.35) +
        (skill_match_pct * 0.35) +
        (keyword_match_pct * 0.20) +
        (completeness_pct * 0.10)
    )

    final_score = int(round(max(0.0, min(100.0, weighted_score))))
    return final_score

def evaluate_match_tier(ats_score):
    """Returns human-readable matching rating based on final ATS score."""
    if ats_score >= 85:
        return {"tier": "Excellent Match", "badge": "success", "color": "#10B981"}
    elif ats_score >= 70:
        return {"tier": "Good Match", "badge": "info", "color": "#3B82F6"}
    elif ats_score >= 50:
        return {"tier": "Moderate Match", "badge": "warning", "color": "#F59E0B"}
    else:
        return {"tier": "Needs Improvement", "badge": "danger", "color": "#EF4444"}
