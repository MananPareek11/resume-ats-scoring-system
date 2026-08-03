import re
import nltk

# Ensure necessary NLTK data packages are available
def ensure_nltk_downloads():
    resources = ['stopwords', 'punkt', 'wordnet', 'omw-1.4']
    for res in resources:
        try:
            nltk.data.find(f'corpora/{res}')
        except LookupError:
            try:
                nltk.data.find(f'tokenizers/{res}')
            except LookupError:
                try:
                    nltk.download(res, quiet=True)
                except Exception as e:
                    print(f"NLTK download failed for {res}: {e}")

ensure_nltk_downloads()

from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize

try:
    STOP_WORDS = set(stopwords.words('english'))
except Exception:
    STOP_WORDS = {
        'a', 'an', 'the', 'and', 'or', 'in', 'on', 'at', 'to', 'for', 'with', 'by',
        'about', 'against', 'between', 'into', 'through', 'during', 'before', 'after',
        'above', 'below', 'from', 'up', 'down', 'in', 'out', 'off', 'over', 'under',
        'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
        'do', 'does', 'did', 'doing', 'can', 'could', 'should', 'would', 'will', 'my',
        'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they'
    }

LEMMATIZER = WordNetLemmatizer()

def clean_text(raw_text):
    """Basic normalization: lowercasing, stripping URLs, emails, special symbols."""
    if not raw_text:
        return ""
    
    text = raw_text.lower()
    # Remove URLs
    text = re.sub(r'https?://\S+|www\.\S+', '', text)
    # Replace non-alphanumeric (except +, #, ., - which belong to languages like C++, C#, .NET) with space
    text = re.sub(r'[^a-z0-9+#\.\-\s]', ' ', text)
    # Remove standalone punctuation
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def preprocess_text(raw_text):
    """
    Full NLP preprocessing pipeline:
    1. Clean raw text
    2. Tokenize words
    3. Remove stop words & non-alphanumeric noise
    4. Apply WordNet lemmatization
    """
    cleaned = clean_text(raw_text)
    if not cleaned:
        return ""

    try:
        tokens = word_tokenize(cleaned)
    except Exception:
        tokens = cleaned.split()

    filtered_tokens = []
    for token in tokens:
        # Strip trailing dots or dashes from words
        t_clean = token.strip('.-')
        if t_clean and t_clean not in STOP_WORDS and len(t_clean) > 1:
            try:
                lemma = LEMMATIZER.lemmatize(t_clean)
            except Exception:
                lemma = t_clean
            filtered_tokens.append(lemma)

    return " ".join(filtered_tokens)

def detect_sections(raw_text):
    """
    Detects presence of standard resume sections and contact information.
    Used for completeness evaluation.
    """
    text_lower = raw_text.lower()
    
    sections = {
        "contact_info": bool(re.search(r'\b(email|phone|mobile|github|linkedin|location|address|@)\b', text_lower)),
        "education": bool(re.search(r'\b(education|university|degree|bachelor|master|phd|bs|ms|college|academic)\b', text_lower)),
        "experience": bool(re.search(r'\b(experience|employment|work history|career|job|internship|roles)\b', text_lower)),
        "skills": bool(re.search(r'\b(skills|technical skills|technologies|proficiencies|competencies|expertise)\b', text_lower)),
        "projects": bool(re.search(r'\b(projects|personal projects|key projects|portfolio)\b', text_lower)),
        "certifications": bool(re.search(r'\b(certifications|certificates|licenses|training|credentials)\b', text_lower))
    }
    
    word_count = len(text_lower.split())
    
    return {
        "sections": sections,
        "word_count": word_count,
        "completeness_score": int((sum(sections.values()) / len(sections)) * 100)
    }
