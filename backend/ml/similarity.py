import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

def calculate_cosine_similarity(resume_vector, job_vector):
    """
    Computes Cosine Similarity between TF-IDF representations of resume and job description.
    Returns cosine similarity score as a percentage float bounded in [0.0, 100.0].
    """
    try:
        sim_matrix = cosine_similarity(resume_vector, job_vector)
        score = float(sim_matrix[0][0])
        # Convert to percentage and cap between 0 and 100
        score_pct = round(max(0.0, min(1.0, score)) * 100, 2)
        return score_pct
    except Exception as e:
        print(f"Error calculating cosine similarity: {e}")
        return 0.0

def calculate_jaccard_similarity(set1, set2):
    """
    Computes Jaccard Similarity between two sets (e.g. set of skills or keywords).
    Returns similarity as a percentage [0.0, 100.0].
    """
    if not set1 or not set2:
        return 0.0
    intersection = len(set(set1).intersection(set(set2)))
    union = len(set(set1).union(set(set2)))
    if union == 0:
        return 0.0
    return round((intersection / union) * 100, 2)
