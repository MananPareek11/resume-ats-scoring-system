import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { History, Trash2, Calendar, FileText, ChevronRight, RefreshCw, TrendingUp } from 'lucide-react';
import ResultsDashboard from '../components/ResultsDashboard';

export default function HistoryPage() {
  const [historyItems, setHistoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchHistory = () => {
    setLoading(true);
    setError(null);
    axios.get('/api/history/')
      .then(res => {
        if (Array.isArray(res.data)) {
          setHistoryItems(res.data);
        } else {
          setHistoryItems([]);
          setError("Received unexpected format from evaluation history database.");
        }
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load evaluation history from database. Please verify backend server status.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this evaluation scan result?")) return;
    try {
      await axios.delete(`/api/history/${id}/`);
      setHistoryItems(prev => prev.filter(item => item.id !== id));
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete record.");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', borderBottom: '1px solid var(--hairline-on-dark)', paddingBottom: '20px' }}>
        <div>
          <div className="badge-no-ai" style={{ marginBottom: '8px' }}>
            <TrendingUp size={14} color="var(--primary)" /> Database Scan Records
          </div>
          <h2 style={{ fontSize: '32px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <History size={28} color="var(--primary)" /> Evaluation History
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '15px', marginTop: '4px' }}>
            Past ATS compatibility evaluation scans stored locally in SQLite database.
          </p>
        </div>

        <button className="button-secondary-on-dark" onClick={fetchHistory} style={{ fontSize: '13px' }}>
          <RefreshCw size={14} className={loading ? "spinner" : ""} /> Refresh History
        </button>
      </div>

      {/* Selected Item Detail View Modal/Panel */}
      {selectedItem && (
        <div className="markets-table-card" style={{ border: '1px solid var(--primary)', padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase' }}>
                Evaluation Record Detail
              </span>
              <h3 style={{ fontSize: '24px', marginTop: '2px' }}>
                {selectedItem.job_title || 'Position Analysis'}
              </h3>
            </div>
            <button
              className="button-secondary-on-dark"
              onClick={() => setSelectedItem(null)}
              style={{ fontSize: '12px', padding: '6px 14px', height: '34px' }}
            >
              Close Detail View
            </button>
          </div>
          <ResultsDashboard result={selectedItem} />
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--muted)' }}>
          <RefreshCw size={32} className="spinner" style={{ marginBottom: '16px', color: 'var(--primary)' }} />
          <p>Fetching evaluation history logs...</p>
        </div>
      ) : error ? (
        <div style={{ backgroundColor: 'rgba(246, 70, 93, 0.15)', border: '1px solid var(--trading-down)', color: 'var(--trading-down)', padding: '16px', fontSize: '14px', fontWeight: 600, borderRadius: 'var(--rounded-md)' }}>
          {error}
        </div>
      ) : historyItems.length === 0 ? (
        <div className="markets-table-card" style={{ padding: '64px', textAlign: 'center', color: 'var(--muted)' }}>
          <FileText size={48} style={{ opacity: 0.4, marginBottom: '16px' }} />
          <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>No Evaluation History Found</h3>
          <p style={{ fontSize: '14px' }}>Go to the ATS Analyzer tab to evaluate your first resume against a job role.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {historyItems.map((item) => {
            const dateStr = item.created_at ? new Date(item.created_at).toLocaleString() : 'Recent';
            const matchedCount = Array.isArray(item.matched_skills) ? item.matched_skills.length : 0;
            const missingCount = Array.isArray(item.missing_skills) ? item.missing_skills.length : 0;

            return (
              <div
                key={item.id}
                className="markets-table-card"
                onClick={() => setSelectedItem(item)}
                style={{
                  padding: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '16px',
                  borderLeft: '4px solid var(--primary)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1, minWidth: '280px' }}>
                  
                  {/* Binance Tabular Score Box */}
                  <div className="number-tabular" style={{
                    width: '56px',
                    height: '56px',
                    backgroundColor: 'var(--surface-elevated-dark)',
                    border: '1px solid var(--hairline-on-dark)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '20px',
                    borderRadius: 'var(--rounded-lg)'
                  }}>
                    {item.ats_score ?? 0}%
                  </div>

                  <div>
                    <h4 style={{ fontSize: '18px', marginBottom: '2px' }}>
                      {item.job_title || 'Position Analysis'}
                    </h4>
                    <p style={{ fontSize: '13px', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                      <span><Calendar size={13} style={{ display: 'inline', marginRight: '4px' }} /> {dateStr}</span>
                      <span>• {matchedCount} Matched Skills</span>
                      <span>• {missingCount} Missing Skills</span>
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{
                    backgroundColor: 'var(--surface-elevated-dark)',
                    border: '1px solid var(--hairline-on-dark)',
                    color: 'var(--on-dark)',
                    fontSize: '12px',
                    fontWeight: 600,
                    padding: '6px 12px',
                    borderRadius: 'var(--rounded-sm)'
                  }}>
                    {item.match_tier || 'Analyzed'}
                  </span>

                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--rounded-md)',
                      backgroundColor: 'var(--surface-elevated-dark)',
                      border: '1px solid var(--hairline-on-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                    title="Delete record"
                  >
                    <Trash2 size={16} color="var(--trading-down)" />
                  </button>

                  <ChevronRight size={18} color="var(--primary)" />
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
