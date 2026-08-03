import React from 'react';
import { ShieldCheck, Code2, Layers } from 'lucide-react';

export default function About() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Header */}
      <div>
        <div className="badge-no-ai" style={{ marginBottom: '12px' }}>
          <Layers size={14} color="var(--primary)" /> STATISTICAL ENGINE SPECIFICATIONS
        </div>
        <h2 style={{ fontSize: '40px' }}>
          Machine Learning & NLP Architecture
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '16px', marginTop: '8px', lineHeight: 1.6 }}>
          Learn how traditional mathematical text processing algorithms evaluate candidate resumes without relying on Generative AI or Large Language Models. Engineered for deterministic precision.
        </p>
      </div>

      {/* Zero AI Policy Banner */}
      <section className="markets-table-card" style={{ borderLeft: '4px solid var(--primary)', padding: '32px' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase' }}>
          COMPLIANCE DIRECTIVE
        </span>
        <h3 style={{ fontSize: '24px', margin: '6px 0 10px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck size={24} color="var(--primary)" /> Zero Generative AI Policy
        </h3>
        <p style={{ color: 'var(--body)', fontSize: '14px', lineHeight: 1.6 }}>
          This system is engineered strictly in accordance with classical Machine Learning principles. It does <strong>NOT</strong> utilize OpenAI APIs, ChatGPT, Gemini, Claude, Llama, LangChain, RAG pipelines, or external cloud AI models. Analysis is 100% deterministic, reproducible, fast, and privacy-focused.
        </p>
      </section>

      {/* Core Mathematical Components Breakdown */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <h3 style={{ fontSize: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Code2 size={22} color="var(--primary)" /> 4-Step Technical Workflow Pipeline
          </h3>
        </div>

        <div className="spec-cell">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase' }}>STAGE 01</span>
          <h4 style={{ fontSize: '18px', margin: '4px 0 8px 0' }}>1. Text Normalization & NLTK Lemmatization</h4>
          <p style={{ color: 'var(--body)', fontSize: '14px', lineHeight: 1.6 }}>
            Uploaded PDF and DOCX files are converted into raw string streams. Non-alphanumeric noise is removed via regex. Tokens are processed using NLTK stop-word filters and dictionary-normalized to base dictionary forms using WordNet lemmatization.
          </p>
        </div>

        <div className="spec-cell">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-turquoise)', textTransform: 'uppercase' }}>STAGE 02</span>
          <h4 style={{ fontSize: '18px', margin: '4px 0 8px 0' }}>2. TF-IDF (Term Frequency-Inverse Document Frequency)</h4>
          <p style={{ color: 'var(--body)', fontSize: '14px', lineHeight: 1.6 }}>
            Text is converted into numerical n-gram matrices (unigrams & bigrams) using Scikit-Learn's <code>TfidfVectorizer</code>:
            <code style={{ display: 'block', backgroundColor: 'var(--canvas-dark)', border: '1px solid var(--hairline-on-dark)', borderLeft: '3px solid var(--primary)', padding: '14px', marginTop: '10px', color: 'var(--on-dark)', fontFamily: 'var(--font-number)', fontWeight: 600, fontSize: '13px' }}>
              TF-IDF(t, d, D) = TF(t, d) × log( |D| / |{'{'}d ∈ D : t ∈ d{'}'}| )
            </code>
            This measures word significance relative to both individual documents and broader corpora.
          </p>
        </div>

        <div className="spec-cell">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--trading-up)', textTransform: 'uppercase' }}>STAGE 03</span>
          <h4 style={{ fontSize: '18px', margin: '4px 0 8px 0' }}>3. Cosine Similarity Vector Matrix</h4>
          <p style={{ color: 'var(--body)', fontSize: '14px', lineHeight: 1.6 }}>
            Similarity between the resume feature vector (A) and job vector (B) is calculated as the vector dot product divided by vector magnitudes:
            <code style={{ display: 'block', backgroundColor: 'var(--canvas-dark)', border: '1px solid var(--hairline-on-dark)', borderLeft: '3px solid var(--trading-up)', padding: '14px', marginTop: '10px', color: 'var(--on-dark)', fontFamily: 'var(--font-number)', fontWeight: 600, fontSize: '13px' }}>
              COSINE SIMILARITY = (A · B) / (||A|| × ||B||)
            </code>
            This provides a spatial angle similarity score bounded between 0.0% and 100.0%.
          </p>
        </div>

        <div className="spec-cell">
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase' }}>STAGE 04</span>
          <h4 style={{ fontSize: '18px', margin: '4px 0 8px 0' }}>4. Multi-Factor Weighted ATS Scoring Model</h4>
          <p style={{ color: 'var(--body)', fontSize: '14px', lineHeight: 1.6 }}>
            The predicted ATS Compatibility Score combines multi-dimensional feature metrics using calibrated weights:
          </p>
          <ul style={{ color: 'var(--body)', fontSize: '14px', paddingLeft: '20px', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li><strong style={{ color: 'var(--primary)' }}>35% WEIGHT:</strong> Vector Cosine Similarity</li>
            <li><strong style={{ color: 'var(--trading-up)' }}>35% WEIGHT:</strong> Skill Taxonomy Overlap Rate</li>
            <li><strong style={{ color: 'var(--on-dark)' }}>20% WEIGHT:</strong> TF-IDF N-Gram Keyword Coverage</li>
            <li><strong style={{ color: 'var(--muted)' }}>10% WEIGHT:</strong> Resume Section Completeness</li>
          </ul>
        </div>
      </section>

      {/* Tech Stack Table Card */}
      <section className="markets-table-card" style={{ padding: '28px' }}>
        <h3 style={{ fontSize: '22px', marginBottom: '16px' }}>
          Technology Stack Overview
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--hairline-on-dark)', color: 'var(--muted)', fontSize: '12px', fontWeight: 600 }}>
                <th style={{ padding: '10px 8px' }}>LAYER</th>
                <th style={{ padding: '10px 8px' }}>TECHNOLOGIES & LIBRARIES</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--hairline-on-dark)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 600, color: 'var(--on-dark)' }}>FRONTEND</td>
                <td style={{ padding: '12px 8px', color: 'var(--body)' }}>React.js 18, HTML5, Vanilla CSS3 (Binance Design System), Lucide Icons, Vite</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--hairline-on-dark)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 600, color: 'var(--on-dark)' }}>BACKEND</td>
                <td style={{ padding: '12px 8px', color: 'var(--body)' }}>Django 5.0, Django REST Framework, django-cors-headers</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--hairline-on-dark)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 600, color: 'var(--on-dark)' }}>ML & NLP</td>
                <td style={{ padding: '12px 8px', color: 'var(--body)' }}>Python, Scikit-learn, NLTK, NumPy, Pandas, Regex, pypdf, python-docx</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 8px', fontWeight: 600, color: 'var(--on-dark)' }}>DATABASE</td>
                <td style={{ padding: '12px 8px', color: 'var(--body)' }}>SQLite3 (Evaluation History, Resume Metadata & Job Descriptions)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
