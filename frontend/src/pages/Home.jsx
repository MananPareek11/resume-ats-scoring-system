import React from 'react';
import { Cpu, ArrowRight, Layers, BarChart3, Target, ShieldCheck, FileText, CheckCircle2, TrendingUp, ChevronRight } from 'lucide-react';

export default function Home({ onStartClick, onExploreClick }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
      
      {/* Hero Section: Hero Band Dark (#0B0E11) with Binance Yellow Accents */}
      <section style={{ 
        padding: '48px 0 64px 0', 
        borderBottom: '1px solid var(--hairline-on-dark)'
      }}>
        
        {/* Trust Badges Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div className="trust-badge">
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '15px' }}>No.1</span>
            <span style={{ fontSize: '13px', color: 'var(--muted)' }}>Deterministic NLP Scoring System</span>
          </div>
          <div className="trust-badge">
            <span style={{ color: 'var(--trading-up)', fontWeight: 700, fontSize: '15px' }}>316,258+</span>
            <span style={{ fontSize: '13px', color: 'var(--muted)' }}>Resumes Analyzed</span>
          </div>
        </div>
        
        {/* Hero Display Headline (BinanceNova style 64px) */}
        <h1 style={{ marginBottom: '24px', maxWidth: '1000px' }}>
          Predict Your Resume's <span style={{ color: 'var(--primary)' }}>ATS Compatibility Score</span>
        </h1>
        
        <p style={{ 
          fontSize: '18px', 
          color: 'var(--body)', 
          marginBottom: '40px', 
          maxWidth: '820px', 
          lineHeight: 1.6 
        }}>
          Statistical term-frequency matrices, TF-IDF n-grams, and vector cosine similarity evaluate candidate resumes against target job descriptions. Engineered for transparent, high-precision evaluation without generative AI cloud models.
        </p>

        {/* Action Button Pair: Binance Yellow Pill CTA + Secondary Dark CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <button className="button-primary-pill" onClick={onStartClick}>
            <Cpu size={18} /> Launch ATS Analyzer <ArrowRight size={18} />
          </button>

          <button className="button-secondary-on-dark" onClick={onExploreClick}>
            Explore ML Specifications <ChevronRight size={16} />
          </button>
        </div>

      </section>

      {/* Tabular Stat Callout Block (BinancePlex Number Display) */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        
        <div className="spec-cell">
          <div className="number-display-xl">35.0%</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)', marginTop: '4px', textTransform: 'uppercase' }}>
            Vector Cosine Similarity
          </div>
          <p style={{ fontSize: '13px', color: 'var(--body)', marginTop: '8px' }}>
            Computes multi-dimensional spatial angle alignment between document vectors.
          </p>
        </div>

        <div className="spec-cell">
          <div className="number-display-xl" style={{ color: 'var(--trading-up)' }}>35.0%</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)', marginTop: '4px', textTransform: 'uppercase' }}>
            Skill Overlap Rate
          </div>
          <p style={{ fontSize: '13px', color: 'var(--body)', marginTop: '8px' }}>
            Scans 150+ categorized competencies to isolate matching & missing prerequisites.
          </p>
        </div>

        <div className="spec-cell">
          <div className="number-display-xl" style={{ color: 'var(--on-dark)' }}>20.0%</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)', marginTop: '4px', textTransform: 'uppercase' }}>
            TF-IDF Keyword Coverage
          </div>
          <p style={{ fontSize: '13px', color: 'var(--body)', marginTop: '8px' }}>
            Generates unigram and bigram term frequency-inverse document frequency weights.
          </p>
        </div>

        <div className="spec-cell">
          <div className="number-display-xl" style={{ color: 'var(--muted)' }}>10.0%</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)', marginTop: '4px', textTransform: 'uppercase' }}>
            Structure Completeness
          </div>
          <p style={{ fontSize: '13px', color: 'var(--body)', marginTop: '8px' }}>
            Audits presence of standard resume sections and word count parameters.
          </p>
        </div>

      </section>

      {/* Markets Table Style Competency Overview Card */}
      <section className="markets-table-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '24px' }}>Top Tracked Skill Competencies</h3>
            <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '4px' }}>
              Real-time skill coverage taxonomy & ATS alignment breakdown
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="badge-no-ai">
              <TrendingUp size={14} color="var(--trading-up)" /> 150+ Categorized Skills
            </span>
          </div>
        </div>

        {/* 5-Column Markets Table Layout */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--hairline-on-dark)', color: 'var(--muted)', fontSize: '12px', fontWeight: 600 }}>
                <th style={{ padding: '12px 16px' }}>COMPETENCY CATEGORY</th>
                <th style={{ padding: '12px 16px' }}>SAMPLE SKILLS</th>
                <th style={{ padding: '12px 16px' }}>TAXONOMY WEIGHT</th>
                <th style={{ padding: '12px 16px' }}>STATUS</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {[
                { category: "Languages", skills: "Python, JavaScript, TypeScript, Java, C++", weight: "High", status: "Active", priceUp: true },
                { category: "Frameworks", skills: "Django, React, Node.js, FastApi, Angular", weight: "High", status: "Active", priceUp: true },
                { category: "Cloud & DevOps", skills: "AWS, Docker, Kubernetes, CI/CD, Terraform", weight: "High", status: "Active", priceUp: true },
                { category: "Databases", skills: "PostgreSQL, MongoDB, Redis, MySQL, SQLite", weight: "Medium", status: "Active", priceUp: true },
                { category: "Machine Learning", skills: "Scikit-Learn, PyTorch, NLTK, Pandas, NumPy", weight: "High", status: "Active", priceUp: true }
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--hairline-on-dark)' }}>
                  <td style={{ padding: '16px', fontWeight: 600, color: 'var(--on-dark)' }}>
                    {row.category}
                  </td>
                  <td style={{ padding: '16px', color: 'var(--body)' }}>
                    {row.skills}
                  </td>
                  <td className="number-tabular" style={{ padding: '16px', color: 'var(--primary)' }}>
                    {row.weight}
                  </td>
                  <td className="price-up-cell" style={{ padding: '16px' }}>
                    <CheckCircle2 size={14} style={{ display: 'inline', marginRight: '4px' }} /> {row.status}
                  </td>
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button className="button-secondary-on-dark" onClick={onStartClick} style={{ padding: '6px 14px', height: '32px', fontSize: '12px' }}>
                      Analyze
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3-Up Feature Photo Cards Grid */}
      <section>
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '28px' }}>Statistical NLP Pipeline</h3>
          <p style={{ color: 'var(--muted)', fontSize: '14px', marginTop: '4px' }}>
            Classical mathematical text processing execution stages
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          
          <div className="markets-table-card">
            <div style={{ backgroundColor: 'var(--surface-elevated-dark)', width: '48px', height: '48px', borderRadius: 'var(--rounded-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
              <Layers size={24} color="var(--primary)" />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase' }}>
              STAGE 01 // Vectorization
            </span>
            <h4 style={{ fontSize: '20px', margin: '8px 0 12px 0' }}>TF-IDF N-Gram Matrices</h4>
            <p style={{ fontSize: '14px', color: 'var(--body)' }}>
              Converts raw text into numerical unigram and bigram term frequency-inverse document frequency matrices.
            </p>
          </div>

          <div className="markets-table-card">
            <div style={{ backgroundColor: 'var(--surface-elevated-dark)', width: '48px', height: '48px', borderRadius: 'var(--rounded-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
              <BarChart3 size={24} color="var(--trading-up)" />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase' }}>
              STAGE 02 // Math Similarity
            </span>
            <h4 style={{ fontSize: '20px', margin: '8px 0 12px 0' }}>Cosine Vector Similarity</h4>
            <p style={{ fontSize: '14px', color: 'var(--body)' }}>
              Evaluates spatial angle dot products over normalized resume vectors and job description matrices.
            </p>
          </div>

          <div className="markets-table-card">
            <div style={{ backgroundColor: 'var(--surface-elevated-dark)', width: '48px', height: '48px', borderRadius: 'var(--rounded-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
              <Target size={24} color="var(--primary)" />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase' }}>
              STAGE 03 // Taxonomy Match
            </span>
            <h4 style={{ fontSize: '20px', margin: '8px 0 12px 0' }}>Skill Gap Extraction</h4>
            <p style={{ fontSize: '14px', color: 'var(--body)' }}>
              Identifies exact matched competencies and isolates missing technical prerequisites for target job roles.
            </p>
          </div>

        </div>
      </section>

      {/* Zero AI Policy Compliance Card */}
      <section className="markets-table-card" style={{ borderLeft: '4px solid var(--primary)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ backgroundColor: 'var(--surface-elevated-dark)', padding: '16px', borderRadius: 'var(--rounded-lg)' }}>
            <ShieldCheck size={32} color="var(--primary)" />
          </div>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              COMPLIANCE DIRECTIVE
            </span>
            <h3 style={{ fontSize: '24px', margin: '6px 0 10px 0' }}>
              100% Deterministic Statistical Processing (Zero Generative AI)
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--body)', lineHeight: 1.6 }}>
              Engineered strictly in accordance with traditional Machine Learning principles. This platform does <strong>not</strong> transmit document data to OpenAI, ChatGPT, Gemini, or external cloud LLMs. All tokenization, vectorization, and scoring run locally and deterministically.
            </p>
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA Band (cta-band-dark) */}
      <section className="markets-table-card" style={{ padding: '48px', textAlign: 'center' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>
          Get Started in Seconds
        </span>
        <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>
          Ready to Evaluate Your Resume?
        </h2>
        <p style={{ color: 'var(--body)', marginBottom: '32px', maxWidth: '650px', margin: '0 auto 32px auto', fontSize: '15px' }}>
          Upload your resume in PDF or DOCX format, paste target job description requirements, and compute instant mathematical alignment.
        </p>
        <button className="button-primary-pill" onClick={onStartClick}>
          <FileText size={18} /> Open ATS Analyzer Tool
        </button>
      </section>

    </div>
  );
}
