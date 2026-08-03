import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Lightbulb, Target, Layers, FileCheck2, Copy, Check } from 'lucide-react';

export default function ResultsDashboard({ result }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const ats_score = result.ats_score ?? 0;
  const match_tier = result.match_tier || 'Moderate Match';
  const cosine_similarity = result.cosine_similarity ?? 0;
  const skill_match = result.skill_match ?? 0;
  const keyword_match = result.keyword_match ?? 0;
  const completeness = result.completeness ?? 0;
  const word_count = result.word_count ?? 0;
  
  const matched_skills = Array.isArray(result.matched_skills) ? result.matched_skills : [];
  const missing_skills = Array.isArray(result.missing_skills) ? result.missing_skills : [];
  const matched_keywords = Array.isArray(result.matched_keywords) ? result.matched_keywords : [];
  const missing_keywords = Array.isArray(result.missing_keywords) ? result.missing_keywords : [];
  const suggestions = Array.isArray(result.suggestions) ? result.suggestions : [];
  const detected_sections = (result.detected_sections && typeof result.detected_sections === 'object') ? result.detected_sections : {};

  const handleCopyMissingSkills = () => {
    if (missing_skills.length === 0) return;
    navigator.clipboard.writeText(missing_skills.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner: Score Display in Binance Yellow & Dark Surface */}
      <div className="markets-table-card" style={{ padding: '32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px', alignItems: 'center' }}>
        
        {/* Large Tabular Score Display (BinancePlex style) */}
        <div style={{ textAlign: 'center', borderRight: '1px solid var(--hairline-on-dark)', paddingRight: '24px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
            Overall ATS Compatibility Score
          </span>
          <div className="number-tabular" style={{ fontSize: '5rem', fontWeight: 800, lineHeight: 1, color: 'var(--primary)' }}>
            {ats_score}%
          </div>
          
          <div style={{ height: '3px', width: '100px', backgroundColor: 'var(--primary)', margin: '16px auto' }} />

          <span style={{
            backgroundColor: 'var(--surface-elevated-dark)',
            border: '1px solid var(--hairline-on-dark)',
            color: 'var(--on-dark)',
            padding: '6px 16px',
            fontSize: '12px',
            fontWeight: 600,
            borderRadius: 'var(--rounded-md)',
            display: 'inline-block'
          }}>
            Match Tier: <span style={{ color: 'var(--primary)' }}>{match_tier}</span>
          </span>
        </div>

        {/* 4 Metric Benchmark Block */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          
          <div className="spec-cell">
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase' }}>SKILL ALIGNMENT</div>
            <div className="number-tabular" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--on-dark)' }}>{skill_match}%</div>
            <div style={{ height: '3px', backgroundColor: 'var(--canvas-dark)', marginTop: '8px', borderRadius: 'var(--rounded-pill)' }}>
              <div style={{ width: `${Math.max(0, Math.min(100, skill_match))}%`, height: '100%', backgroundColor: 'var(--primary)' }} />
            </div>
          </div>

          <div className="spec-cell">
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--trading-up)', textTransform: 'uppercase' }}>KEYWORD DENSITY</div>
            <div className="number-tabular" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--on-dark)' }}>{keyword_match}%</div>
            <div style={{ height: '3px', backgroundColor: 'var(--canvas-dark)', marginTop: '8px', borderRadius: 'var(--rounded-pill)' }}>
              <div style={{ width: `${Math.max(0, Math.min(100, keyword_match))}%`, height: '100%', backgroundColor: 'var(--trading-up)' }} />
            </div>
          </div>

          <div className="spec-cell">
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--on-dark)', textTransform: 'uppercase' }}>COSINE SIMILARITY</div>
            <div className="number-tabular" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--on-dark)' }}>{cosine_similarity}%</div>
            <div style={{ height: '3px', backgroundColor: 'var(--canvas-dark)', marginTop: '8px', borderRadius: 'var(--rounded-pill)' }}>
              <div style={{ width: `${Math.max(0, Math.min(100, cosine_similarity))}%`, height: '100%', backgroundColor: 'var(--on-dark)' }} />
            </div>
          </div>

          <div className="spec-cell">
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase' }}>STRUCTURE AUDIT</div>
            <div className="number-tabular" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--on-dark)' }}>{completeness}%</div>
            <div style={{ height: '3px', backgroundColor: 'var(--canvas-dark)', marginTop: '8px', borderRadius: 'var(--rounded-pill)' }}>
              <div style={{ width: `${Math.max(0, Math.min(100, completeness))}%`, height: '100%', backgroundColor: 'var(--muted)' }} />
            </div>
          </div>

        </div>
      </div>

      {/* Competency Taxonomy Breakdown */}
      <div className="markets-table-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Target size={20} color="var(--primary)" /> Competency Taxonomy Breakdown
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '2px' }}>
              Identified {matched_skills.length} matched skills and {missing_skills.length} missing prerequisites.
            </p>
          </div>

          <div>
            {missing_skills.length > 0 && (
              <button
                className="button-secondary-on-dark"
                onClick={handleCopyMissingSkills}
                style={{ fontSize: '12px', padding: '8px 14px', height: '34px' }}
              >
                {copied ? <Check size={14} color="var(--trading-up)" /> : <Copy size={14} />}
                {copied ? 'Copied Missing Skills' : 'Copy Missing Skills'}
              </button>
            )}
          </div>
        </div>

        {/* Matched & Missing Skill Tag Grids */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          
          <div className="spec-cell">
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--trading-up)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} /> MATCHED COMPETENCIES ({matched_skills.length})
            </span>
            {matched_skills.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {matched_skills.map((skill, i) => (
                  <span key={i} className="skill-pill matched">
                    <CheckCircle2 size={12} /> {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--muted)', fontSize: '13px' }}>No direct matching skills detected.</p>
            )}
          </div>

          <div className="spec-cell">
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--trading-down)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertTriangle size={16} /> MISSING PREREQUISITES ({missing_skills.length})
            </span>
            {missing_skills.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {missing_skills.map((skill, i) => (
                  <span key={i} className="skill-pill missing">
                    + {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--trading-up)', fontSize: '13px' }}>All target competencies present.</p>
            )}
          </div>

        </div>
      </div>

      {/* Rule-Based Recommendations */}
      <div className="markets-table-card">
        <h3 style={{ fontSize: '20px', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lightbulb size={20} color="var(--primary)" /> Optimization Directives ({suggestions.length})
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '20px' }}>
          Deterministic directives computed directly from section presence, TF-IDF term density, and skill coverage.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {suggestions.map((sug, idx) => {
            const priority = sug?.priority || 'Medium';
            const priorityClass = priority === 'High' ? 'priority-high' : priority === 'Medium' ? 'priority-medium' : 'priority-low';
            return (
              <div key={idx} className="spec-cell">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                  <h4 style={{ fontSize: '15px' }}>
                    {idx + 1}. {sug?.title || 'Improvement Directive'}
                  </h4>
                  <span className={priorityClass}>
                    {priority} Priority
                  </span>
                </div>
                <p style={{ color: 'var(--body)', fontSize: '13px', lineHeight: 1.5 }}>
                  {sug?.description || sug?.message || ''}
                </p>
                {sug?.action && (
                  <div style={{
                    backgroundColor: 'var(--canvas-dark)',
                    borderLeft: '3px solid var(--primary)',
                    padding: '10px 14px',
                    fontSize: '13px',
                    color: 'var(--on-dark)',
                    marginTop: '10px',
                    borderRadius: 'var(--rounded-sm)'
                  }}>
                    <strong style={{ color: 'var(--primary)' }}>Actionable Guidance:</strong> {sug.action}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Keywords & Section Audit Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        
        <div className="spec-cell">
          <h4 style={{ fontSize: '16px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={16} color="var(--primary)" /> TF-IDF Term Density
          </h4>
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '6px', fontWeight: 600 }}>
              MATCHED KEYPHRASES ({matched_keywords.length}):
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {matched_keywords.slice(0, 10).map((kw, i) => (
                <span key={i} className="skill-pill" style={{ backgroundColor: 'var(--canvas-dark)', border: '1px solid var(--hairline-on-dark)', color: 'var(--on-dark)', fontSize: '11px' }}>
                  {kw}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '6px', fontWeight: 600 }}>
              MISSING KEYPHRASES ({missing_keywords.length}):
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {missing_keywords.slice(0, 10).map((kw, i) => (
                <span key={i} className="skill-pill" style={{ backgroundColor: 'var(--canvas-dark)', border: '1px solid var(--hairline-on-dark)', color: 'var(--muted)', fontSize: '11px' }}>
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="spec-cell">
          <h4 style={{ fontSize: '16px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileCheck2 size={16} color="var(--on-dark)" /> Resume Structure Audit
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {Object.entries(detected_sections).map(([sec, present], i) => (
              <div key={i} style={{
                backgroundColor: 'var(--canvas-dark)',
                border: `1px solid ${present ? 'var(--hairline-on-dark)' : 'var(--trading-down)'}`,
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '11px',
                fontWeight: 600,
                borderRadius: 'var(--rounded-sm)'
              }}>
                <span>{sec.replace('_', ' ').toUpperCase()}</span>
                {present ? <CheckCircle2 size={14} color="var(--trading-up)" /> : <AlertTriangle size={14} color="var(--trading-down)" />}
              </div>
            ))}
          </div>
          <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '14px' }}>
            Total Word Count: {word_count} Words
          </p>
        </div>

      </div>

    </div>
  );
}
