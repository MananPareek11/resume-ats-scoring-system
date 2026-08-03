import React, { useState, Component } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Analyzer from './pages/Analyzer';
import HistoryPage from './pages/History';
import About from './pages/About';
import { Globe, ArrowUpRight, AlertCircle, RefreshCw } from 'lucide-react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("UI Error Caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          backgroundColor: 'var(--surface-card-dark)',
          border: '1px solid var(--trading-down)',
          borderRadius: 'var(--rounded-xl)',
          padding: '48px 32px',
          textAlign: 'center',
          color: 'var(--on-dark)',
          margin: '40px auto',
          maxWidth: '640px'
        }}>
          <AlertCircle size={48} color="var(--trading-down)" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Interface View Error</h3>
          <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '24px' }}>
            An unexpected render error occurred in this view.
          </p>
          <button
            className="button-primary"
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
          >
            <RefreshCw size={16} /> Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="app-container">
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Viewport with Error Boundary */}
      <main className="main-content">
        <ErrorBoundary key={activeTab}>
          {activeTab === 'home' && (
            <Home 
              onStartClick={() => setActiveTab('analyzer')} 
              onExploreClick={() => setActiveTab('about')}
            />
          )}
          {activeTab === 'analyzer' && <Analyzer />}
          {activeTab === 'history' && <HistoryPage />}
          {activeTab === 'about' && <About />}
        </ErrorBoundary>
      </main>

      {/* Signature Light Footer */}
      <footer className="footer-light">
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
          
          {/* Yellow Accent Line */}
          <div style={{ height: '3px', width: '100%', backgroundColor: 'var(--primary)' }} />

          {/* Large Headline */}
          <div style={{ maxWidth: '850px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>
              Resume ATS Scoring System // Statistical NLP Engine
            </span>
            <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.2 }}>
              Optimizing candidate evaluation with pure mathematical transparency.
            </h2>
          </div>

          {/* 4-Column Link Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
            
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', marginBottom: '16px' }}>
                ATS Platform
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                <li style={{ cursor: 'pointer', color: 'var(--ink)' }} onClick={() => setActiveTab('home')}>Overview & Engine</li>
                <li style={{ cursor: 'pointer', color: 'var(--ink)' }} onClick={() => setActiveTab('analyzer')}>ATS Analyzer Tool</li>
                <li style={{ cursor: 'pointer', color: 'var(--ink)' }} onClick={() => setActiveTab('history')}>Evaluation Logs</li>
                <li style={{ cursor: 'pointer', color: 'var(--ink)' }} onClick={() => setActiveTab('about')}>ML Architecture</li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', marginBottom: '16px' }}>
                NLP Algorithms
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--muted)' }}>
                <li>TF-IDF Vectorization</li>
                <li>Cosine Similarity Math</li>
                <li>NLTK Lemmatization</li>
                <li>Skill Taxonomy Extraction</li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', marginBottom: '16px' }}>
                Compliance
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--muted)' }}>
                <li>Zero Generative AI Policy</li>
                <li>100% Deterministic Code</li>
                <li>Local SQLite Privacy</li>
                <li>No External LLM Calls</li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink)', marginBottom: '16px' }}>
                Stack & Tools
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--muted)' }}>
                <li>Django REST Framework <ArrowUpRight size={13} style={{ display: 'inline' }} /></li>
                <li>Python Scikit-Learn <ArrowUpRight size={13} style={{ display: 'inline' }} /></li>
                <li>React.js 18 & Vite <ArrowUpRight size={13} style={{ display: 'inline' }} /></li>
                <li>Statistical NLP Architecture</li>
              </ul>
            </div>

          </div>

          {/* Hairline Divider */}
          <div style={{ height: '1px', backgroundColor: 'var(--hairline-on-light)', width: '100%' }} />

          {/* Copyright Row & Language Switcher */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: 'var(--muted)' }}>
            <div>
              © 2026 Resume ATS Analysis System. Pure Machine Learning Engine. All rights reserved.
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid var(--hairline-on-light)',
              padding: '6px 14px',
              color: 'var(--ink)',
              fontSize: '12px',
              fontWeight: 600,
              borderRadius: 'var(--rounded-md)',
              backgroundColor: 'var(--canvas-light)'
            }}>
              <Globe size={14} color="var(--ink)" /> Global // English (EN)
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
