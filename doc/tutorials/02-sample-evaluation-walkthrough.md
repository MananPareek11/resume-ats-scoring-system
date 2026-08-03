# Sample Evaluation Walkthrough Tutorial

This tutorial guides you through running your first complete resume evaluation scan using the included sample datasets.

---

## 1. Select the ATS Analyzer Tab

Click the **ATS Analyzer** button in the top navigation bar or the **Launch ATS Analyzer** button on the homepage to navigate to the `Analyzer` tab.

---

## 2. Load Sample Job Description Template

1. Click the **Load Job Template** dropdown button in the **Job Description** panel.
2. Select **Senior Full Stack Engineer**.
3. Notice how the target job text automatically populates the text area with requirements including Python, Django, React, AWS, Docker, and PostgreSQL.

---

## 3. Upload Sample Resume Document

1. In the **Candidate Resume** panel, click the upload box or select **Load Sample Resume**.
2. Select `sample_data/sample_resume_frontend_developer.txt` or `sample_data/sample_resume_software_engineer.txt`.
3. Verify that the resume text is loaded and word count is displayed.

---

## 4. Execute Analysis Scan

Click the primary yellow button: **Run ATS Score Analysis**.

```
[Processing Request...]
1. Tokenizing & Normalizing Text...
2. Computing Sparse TF-IDF N-Grams...
3. Calculating Cosine Vector Similarity...
4. Extracting Matched & Missing Prerequisites...
5. Evaluating Section Structure & Word Count...
6. Generating Rule-Based Optimization Directives...
```

---

## 5. Review Dashboard Evaluation Output

The **Results Dashboard** will immediately present:

1. **Tabular Overall ATS Compatibility Score**: Displayed as a large numerical percentage (e.g. `88%`) with its classified **Match Tier** (e.g. `Strong Match`).
2. **4 Metric Breakdown Cards**:
   - **Skill Alignment** (`35%` weight): Shows matched vs missing competencies.
   - **Keyword Density** (`20%` weight): Shows top TF-IDF n-grams detected.
   - **Cosine Similarity** (`35%` weight): Displays exact spatial angle similarity.
   - **Structure Audit** (`10%` weight): Verifies section completeness.
3. **Competency Taxonomy Breakdown**:
   - Green pills (`matched`): Skills found in both documents.
   - Red pills (`missing`): Prerequisites required by the JD but absent in the resume.
   - **Copy Missing Skills**: One-click button to copy missing skills to clipboard for easy resume tailoring.
4. **Optimization Directives**: Prioritized recommendations (`High`, `Medium`, `Low`) providing exact actionable advice to improve the resume score.

---

## 6. Inspect Evaluation History Logs

1. Click the **Evaluation Logs** tab in the top navbar.
2. Notice your newly computed scan saved as a card record showing the job title, date, score, matched skill count, and tier badge.
3. Click any record card to open the detail view and re-inspect its full evaluation scorecard.
