import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileText, Briefcase, Play, RefreshCw, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import ResultsDashboard from '../components/ResultsDashboard';

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [resumeId, setResumeId] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  
  const [jobTitle, setJobTitle] = useState('');
  const [jobText, setJobText] = useState('');

  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);
  const [error, setError] = useState(null);
  
  const [analysisResult, setAnalysisResult] = useState(null);
  const [inputMode, setInputMode] = useState('file'); // 'file' or 'paste'

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setUploadedFileName(selectedFile.name);
    setError(null);
    setLoadingUpload(true);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const res = await axios.post('/api/upload-resume/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResumeId(res.data.id);
      setResumeText(res.data.parsed_text);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to upload and parse resume document.');
    } finally {
      setLoadingUpload(false);
    }
  };

  const handleAnalyze = async () => {
    setError(null);
    if (!resumeText && !resumeId) {
      setError("Please upload a resume file or paste resume text before running analysis.");
      return;
    }
    if (!jobText.trim()) {
      setError("Please paste the target job description requirements.");
      return;
    }

    setLoadingAnalyze(true);
    try {
      const payload = {
        job_title: jobTitle.trim() || 'TARGET POSITION',
        job_text: jobText,
        resume_id: resumeId,
        resume_text: resumeText
      };

      const res = await axios.post('/api/analyze/', payload);
      setAnalysisResult(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Analysis execution failed. Please check inputs and retry.');
    } finally {
      setLoadingAnalyze(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Header Section */}
      <div style={{ borderBottom: '1px solid var(--hairline-on-dark)', paddingBottom: '20px' }}>
        <div className="badge-no-ai" style={{ marginBottom: '12px' }}>
          <ShieldCheck size={14} color="var(--primary)" /> STATISTICAL EVALUATION PORTAL
        </div>
        <h2 style={{ fontSize: '32px' }}>Resume ATS Compatibility Analyzer</h2>
        <p style={{ color: 'var(--muted)', fontSize: '15px', marginTop: '6px' }}>
          Upload document artifacts or paste raw text, specify target job position, and calculate vector alignment.
        </p>
      </div>

      {error && (
        <div style={{
          backgroundColor: 'rgba(246, 70, 93, 0.15)',
          border: '1px solid var(--trading-down)',
          color: 'var(--trading-down)',
          padding: '14px 20px',
          borderRadius: 'var(--rounded-md)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontWeight: 600,
          fontSize: '14px'
        }}>
          <AlertCircle size={20} color="var(--trading-down)" />
          <div style={{ flex: 1 }}>{error}</div>
        </div>
      )}

      {/* Inputs Grid Container */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        
        {/* Step 1: Resume Input Card */}
        <div className="markets-table-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase' }}>
                STAGE 01
              </span>
              <h3 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                <FileText size={20} color="var(--primary)" /> Resume Document
              </h3>
            </div>
            
            {/* Input Mode Selector */}
            <div style={{ backgroundColor: 'var(--canvas-dark)', border: '1px solid var(--hairline-on-dark)', padding: '3px', borderRadius: 'var(--rounded-md)', display: 'flex' }}>
              <button
                onClick={() => setInputMode('file')}
                style={{
                  backgroundColor: inputMode === 'file' ? 'var(--primary)' : 'transparent',
                  color: inputMode === 'file' ? 'var(--on-primary)' : 'var(--muted)',
                  padding: '6px 14px',
                  borderRadius: 'var(--rounded-sm)',
                  fontSize: '12px',
                  fontWeight: 600
                }}
              >
                Upload File
              </button>
              <button
                onClick={() => setInputMode('paste')}
                style={{
                  backgroundColor: inputMode === 'paste' ? 'var(--primary)' : 'transparent',
                  color: inputMode === 'paste' ? 'var(--on-primary)' : 'var(--muted)',
                  padding: '6px 14px',
                  borderRadius: 'var(--rounded-sm)',
                  fontSize: '12px',
                  fontWeight: 600
                }}
              >
                Paste Text
              </button>
            </div>
          </div>

          {inputMode === 'file' ? (
            <div style={{
              border: '2px dashed var(--hairline-on-dark)',
              borderRadius: 'var(--rounded-lg)',
              padding: '36px 16px',
              textAlign: 'center',
              backgroundColor: 'var(--canvas-dark)',
              cursor: 'pointer',
              position: 'relative'
            }}>
              <input
                type="file"
                accept=".pdf,.docx,.doc,.txt"
                onChange={handleFileUpload}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
              <Upload size={36} color="var(--primary)" style={{ marginBottom: '12px' }} />
              
              {loadingUpload ? (
                <p style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <RefreshCw size={16} className="spinner" /> Parsing Document...
                </p>
              ) : uploadedFileName ? (
                <div>
                  <p style={{ color: 'var(--trading-up)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    <CheckCircle2 size={16} /> {uploadedFileName}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '4px' }}>
                    {resumeText ? `${resumeText.split(/\s+/).length} Words Extracted` : 'File Ready'}
                  </p>
                </div>
              ) : (
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--on-dark)', marginBottom: '4px' }}>
                    Drag & drop resume file (PDF or DOCX)
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '12px' }}>
                    Supported formats: PDF, DOCX, TXT (Max 10MB)
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste raw resume text here..."
                rows={9}
                style={{
                  width: '100%',
                  backgroundColor: 'var(--canvas-dark)',
                  border: '1px solid var(--hairline-on-dark)',
                  borderRadius: 'var(--rounded-lg)',
                  color: 'var(--on-dark)',
                  padding: '14px',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
              />
              <span style={{ fontSize: '12px', color: 'var(--muted)', float: 'right', marginTop: '6px' }}>
                Word Count: {resumeText ? resumeText.trim().split(/\s+/).length : 0}
              </span>
            </div>
          )}

          {resumeText && (
            <div style={{
              backgroundColor: 'var(--canvas-dark)',
              padding: '12px 16px',
              border: '1px solid var(--hairline-on-dark)',
              borderRadius: 'var(--rounded-md)',
              fontSize: '13px',
              color: 'var(--muted)',
              maxHeight: '120px',
              overflowY: 'auto'
            }}>
              <strong style={{ color: 'var(--primary)', display: 'block', marginBottom: '4px', textTransform: 'uppercase', fontSize: '11px' }}>Parsed Text Preview:</strong>
              {resumeText.substring(0, 300)}...
            </div>
          )}
        </div>

        {/* Step 2: Job Description Card */}
        <div className="markets-table-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-turquoise)', textTransform: 'uppercase' }}>
              STAGE 02
            </span>
            <h3 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <Briefcase size={20} color="var(--accent-turquoise)" /> Target Job Requirements
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Job position title (e.g. Senior Backend Engineer)"
              style={{
                width: '100%',
                backgroundColor: 'var(--canvas-dark)',
                border: '1px solid var(--hairline-on-dark)',
                borderRadius: 'var(--rounded-lg)',
                color: 'var(--on-dark)',
                padding: '12px 16px',
                fontSize: '14px'
              }}
            />

            <textarea
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
              placeholder="Paste target job description requirements here..."
              rows={8}
              style={{
                width: '100%',
                backgroundColor: 'var(--canvas-dark)',
                border: '1px solid var(--hairline-on-dark)',
                borderRadius: 'var(--rounded-lg)',
                color: 'var(--on-dark)',
                padding: '14px',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ marginTop: 'auto' }}>
            <button
              className="button-primary"
              onClick={handleAnalyze}
              disabled={loadingAnalyze || (!resumeText && !resumeId)}
              style={{ width: '100%', justifyContent: 'center', height: '44px' }}
            >
              {loadingAnalyze ? (
                <>
                  <RefreshCw size={16} className="spinner" /> Computing TF-IDF Vectors...
                </>
              ) : (
                <>
                  <Play size={16} /> Run ATS Score Analysis
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Results Dashboard Section */}
      {analysisResult && (
        <div style={{ marginTop: '16px' }}>
          <ResultsDashboard result={analysisResult} />
        </div>
      )}

    </div>
  );
}
