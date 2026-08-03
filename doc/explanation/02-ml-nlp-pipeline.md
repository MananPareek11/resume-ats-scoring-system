# Machine Learning & NLP Pipeline Explanation

This document details the mathematical models, algorithms, and 7-stage execution workflow powering the **Resume ATS Analysis System**.

---

## 1. 7-Stage Pipeline Workflow

```
[Resume PDF/DOCX] ──► Stage 1: Document Parsing ──► Raw Text
                             │
[Job Description] ──► Stage 2: NLTK Text Preprocessing ──► Lemmatized Tokens
                             │
                      Stage 3: Feature Extraction (TF-IDF & Skill Taxonomy)
                             │
                      Stage 4: Cosine Similarity Vector Math
                             │
                      Stage 5: Multi-Factor Weighted Scoring Formula
                             │
                      Stage 6: Rule Engine Directive Generation
                             │
                      Stage 7: SQLite Persistence & JSON Response
```

---

## 2. Mathematical Scoring Formulas

### Multi-Factor Weighted ATS Score

$$\text{ATS Score} = (0.35 \times \text{Cosine Sim}) + (0.35 \times \text{Skill Match}) + (0.20 \times \text{Keyword Match}) + (0.10 \times \text{Completeness})$$

| Metric Factor | Weight | Calculation Method | Description |
| :--- | :--- | :--- | :--- |
| **Cosine Similarity** | **35.0%** | $\frac{\vec{A} \cdot \vec{B}}{\|\vec{A}\| \|\vec{B}\|}$ | Spatial dot product angle between TF-IDF vector embeddings |
| **Skill Match** | **35.0%** | $\frac{|\text{Matched Skills}|}{|\text{Target JD Skills}|} \times 100$ | Exact and alias regex matching against 150+ skill taxonomy |
| **Keyword Match** | **20.0%** | $\frac{|\text{Matched Top Keywords}|}{\min(|\text{JD Top Keywords}|, 20)} \times 100$ | Term frequency coverage of top N-grams |
| **Completeness** | **10.0%** | $\sum \text{Section Weights} + \text{Word Count Penalty}$ | Audit of standard sections (Experience, Education, Skills, Summary) |

---

## 3. Detailed Stage Breakdown

### Stage 1: Document Text Extraction (`backend/ml/parser.py`)
- **PDF Parsing**: Uses `PyPDF2` / `pdfplumber` to extract line-by-line text stream.
- **DOCX Parsing**: Uses `python-docx` to iterate over paragraph nodes.
- **PlainText Parsing**: Direct UTF-8 decoding.

### Stage 2: NLTK Preprocessing (`backend/ml/preprocessing.py`)
- Converts text to lower case and strips special characters (`re.sub(r'[^a-zA-Z0-9\s#+\-]', ' ', text)`).
- Tokenizes string into discrete words.
- Filters English stop-words (`nltk.corpus.stopwords.words('english')`).
- Applies WordNet Lemmatizer (`nltk.stem.WordNetLemmatizer`) to reduce words to root canonical forms (e.g., `"developing" -> "develop"`).

### Stage 3: Feature Extraction (`backend/ml/feature_extraction.py`)
- **TF-IDF N-Grams**: Utilizes `scikit-learn` `TfidfVectorizer(ngram_range=(1, 2))` to build unigram and bigram term frequency-inverse document frequency matrices.
- **Skill Taxonomy Matching**: Compares normalized tokens against 150+ technical competencies grouped into 10 categories (`Languages`, `Frameworks`, `Databases`, `Cloud/DevOps`, `Machine Learning`, `Tools`, `Web Technologies`, `Methodologies`, `Testing`, `Soft Skills`).

### Stage 4: Spatial Cosine Similarity (`backend/ml/similarity.py`)
- Constructs sparse TF-IDF document vectors $\vec{v}_{\text{resume}}$ and $\vec{v}_{\text{job}}$.
- Computes cosine similarity:

$$\text{Cosine}(\vec{v}_{\text{resume}}, \vec{v}_{\text{job}}) = \frac{\sum_{i=1}^{n} v_{\text{resume}, i} \cdot v_{\text{job}, i}}{\sqrt{\sum_{i=1}^{n} v_{\text{resume}, i}^2} \cdot \sqrt{\sum_{i=1}^{n} v_{\text{job}, i}^2}}$$

### Stage 5: Rule Engine Directives (`backend/ml/rule_engine.py`)
- Audits missing resume sections (`Summary`, `Experience`, `Education`, `Skills`, `Projects`).
- Evaluates word count parameters (optimal range: 300 – 1,000 words).
- Generates prioritized directives (`High`, `Medium`, `Low`) with specific actionable suggestions.

---

## 4. Match Tier Classification

The final calculated score is categorized into 4 transparent tiers:

| Score Range | Tier Classification | Visual Color Token |
| :--- | :--- | :--- |
| **85% – 100%** | **Strong Match** | Trading Up Green (`#0ECB81`) |
| **70% – 84%** | **Good Match** | Binance Yellow (`#FCD535`) |
| **50% – 69%** | **Moderate Match** | Neutral Body (`#EAECEF`) |
| **0% – 49%** | **Low Match** | Trading Down Red (`#F6465D`) |
