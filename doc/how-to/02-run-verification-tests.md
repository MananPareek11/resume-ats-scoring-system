# How to Run Verification Tests

This guide explains how to execute the automated verification test script `test_ml_pipeline.py` to validate all 7 stages of the ML engine.

---

## Task Overview

`test_ml_pipeline.py` is a standalone verification script that evaluates sample resume documents against sample job descriptions without requiring the Django web server or React frontend to be running.

---

## Step 1: Open Terminal in Project Root

```bash
cd "Resume ATS"
```

---

## Step 2: Activate Virtual Environment

```bash
# Windows
.\backend\venv\Scripts\Activate.ps1

# macOS / Linux
source backend/venv/bin/activate
```

---

## Step 3: Execute Test Script

Run the Python verification test suite:

```bash
python test_ml_pipeline.py
```

---

## Step 4: Verify Console Output

A successful test execution will print:

```text
==================================================
  RESUME ATS SCORING SYSTEM - ML PIPELINE TEST
==================================================

[1] Preprocessing & Normalization Test... PASSED
[2] TF-IDF Keyword Extraction Test... PASSED
[3] Skill Taxonomy Matching Test... PASSED
[4] Cosine Vector Similarity Test... PASSED
[5] Section Detection Audit Test... PASSED
[6] Weighted ATS Score Calculation... PASSED

--------------------------------------------------
RESULTS SUMMARY:
 - Overall ATS Score: 85.4%
 - Match Tier: Strong Match
 - Cosine Similarity: 81.2%
 - Skill Match Score: 88.0%
 - Keyword Match Score: 80.0%
 - Structural Completeness: 100.0%
 - Matched Skills Count: 14
 - Missing Skills Count: 3
--------------------------------------------------
✓ ALL ML PIPELINE TESTS COMPLETED SUCCESSFULLY!
```
