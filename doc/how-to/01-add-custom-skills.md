# How to Add Custom Skills to Taxonomy

This guide explains how to expand the skill taxonomy and alias dictionaries in `backend/ml/skills_taxonomy.py`.

---

## Task Overview

When new technologies or specialized industry terms emerge, you can add them to the taxonomy to ensure they are detected during resume parsing.

---

## Step 1: Locate `skills_taxonomy.py`

Open [backend/ml/skills_taxonomy.py](file:///c:/Users/Anuradha%20Pareek/.gemini/antigravity-ide/scratch/Resume%20ATS/backend/ml/skills_taxonomy.py).

---

## Step 2: Add Skill to Appropriate Category

Locate the `SKILL_CATEGORIES` dictionary and add your new skill string to the corresponding domain list:

```python
SKILL_CATEGORIES = {
    'Languages': [
        'Python', 'JavaScript', 'TypeScript', 'Go', 'Rust', 'Zig', # Added Zig
    ],
    'Cloud/DevOps': [
        'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Pulumi',       # Added Pulumi
    ]
}
```

---

## Step 3: Add Alias Normalization Mappings

If the technology is commonly abbreviated or referred to by alternate names, add entries to the `SKILL_ALIASES` dictionary in lowercase:

```python
SKILL_ALIASES = {
    'pulumi': 'Pulumi',
    'ziglang': 'Zig',
    'zig language': 'Zig',
}
```

---

## Step 4: Verify Custom Skill Matching

Run the test suite script to verify that your new skill is detected:

```bash
python test_ml_pipeline.py
```

The matching engine automatically builds regex word boundary patterns for all items in `SKILL_CATEGORIES` and `SKILL_ALIASES`.
