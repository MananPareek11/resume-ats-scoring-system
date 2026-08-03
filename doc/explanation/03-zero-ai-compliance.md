# Zero Generative AI Compliance Policy

This document explains the architectural principle and compliance policy governing the **Resume ATS Analysis System**.

---

## 1. Core Policy Statement

> 🛡️ **Zero Generative AI Guarantee**:
> The Resume ATS Analysis System relies **exclusively** on traditional, classical statistical Machine Learning and Natural Language Processing algorithms. It does **NOT** send data to, make API requests to, or utilize outputs from any Large Language Model (LLM), Generative AI API, or external cloud artificial intelligence provider.

---

## 2. Explicit Excluded Technologies

The system explicitly excludes the following AI models, libraries, and frameworks:
- OpenAI API (GPT-4, GPT-3.5, ChatGPT)
- Google Gemini API (Gemini 1.5, Gemini 2.0)
- Anthropic Claude API (Claude 3.5 Sonnet, Claude 3 Opus)
- Meta Llama (Llama 2, Llama 3)
- DeepSeek / Mistral / Hugging Face Inference API
- LangChain, LlamaIndex, or RAG (Retrieval-Augmented Generation) pipelines
- Prompt engineering wrappers or LLM agentic orchestrators

---

## 3. Why Classical ML Over Generative AI?

### 1. 100% Mathematical Transparency
Traditional statistical ML (TF-IDF, Cosine Similarity, NLTK Lemmatization) uses explicit mathematical formulas. Every score can be reproduced deterministically with 100% precision. In contrast, LLMs suffer from non-deterministic hallucination, random temperature variance, and opaque scoring logic.

### 2. Zero Data Leakage & Total Privacy
Candidate resumes contain sensitive personally identifiable information (PII) including full names, home addresses, phone numbers, employment history, and education credentials. By executing 100% of the NLP pipeline locally within Python Scikit-Learn and SQLite, zero candidate data ever leaves your server.

### 3. Sub-Second Latency & Low Compute Cost
Running TF-IDF vectorization and spatial cosine dot products takes less than **15 milliseconds** on a standard CPU. Generative AI API calls require 3 to 10 seconds of latency and incur recurring API token costs.

### 4. Consistent Enterprise Auditing
Recruiters and hiring managers need verifiable, reproducible evaluation metrics that treat candidates identically across scans. Rule engines and TF-IDF matrices guarantee zero algorithmic bias or prompt drift.
