import React, { useState } from 'react';
import { Cpu, Sparkles, History, Info, ShieldCheck, ChevronRight, Menu, X } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Overview', icon: Sparkles },
    { id: 'analyzer', label: 'ATS Analyzer', icon: Cpu },
    { id: 'history', label: 'Evaluation Logs', icon: History },
    { id: 'about', label: 'ML Architecture', icon: Info }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header style={{
      backgroundColor: 'var(--canvas-dark)',
      borderBottom: '1px solid var(--hairline-on-dark)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      height: '64px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        
        {/* Left Side: Mobile Hamburger & Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
            style={{
              background: 'transparent',
              color: 'var(--on-dark)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: 500,
              border: 'none',
              cursor: 'pointer'
            }}
            className="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={20} color="var(--primary)" /> : <Menu size={20} color="var(--on-dark)" />}
          </button>

          {/* Designed Brand Logo & Project Title */}
          <div 
            onClick={() => handleTabClick('home')} 
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          >
            {/* Custom Resume ATS Logo Icon SVG */}
            <div style={{
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer Hexagonal Shield Frame */}
                <path d="M20 2L35 10.5V29.5L20 38L5 29.5V10.5L20 2Z" fill="var(--surface-card-dark)" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round"/>
                {/* Inner Document Sheet */}
                <path d="M13 11H27V29H13V11Z" fill="var(--canvas-dark)" rx="1.5"/>
                {/* Document Content Lines */}
                <line x1="16" y1="15" x2="24" y2="15" stroke="var(--body)" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="16" y1="18" x2="22" y2="18" stroke="var(--body)" strokeWidth="1.5" strokeLinecap="round"/>
                {/* Target Scan Reticle / Score Emblem */}
                <circle cx="20" cy="23.5" r="3.5" fill="var(--primary)"/>
                <path d="M18.5 23.5L19.5 24.5L21.5 22.5" stroke="var(--on-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Stacked Project Title */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ 
                fontSize: '16px', 
                fontWeight: 800, 
                color: 'var(--on-dark)', 
                letterSpacing: '1px', 
                lineHeight: 1.1,
                textTransform: 'uppercase'
              }}>
                RESUME ATS
              </span>
              <span style={{ 
                fontSize: '11.5px', 
                fontWeight: 700, 
                color: 'var(--primary)', 
                letterSpacing: '1.5px', 
                textTransform: 'uppercase',
                lineHeight: 1.1,
                marginTop: '2px'
              }}>
                SCORING SYSTEM
              </span>
            </div>
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                style={{
                  background: 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--body)',
                  padding: '20px 0',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
                  borderRadius: 0,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                <Icon size={15} color={isActive ? 'var(--primary)' : 'var(--muted)'} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right Side: Primary Binance Yellow CTA & Trust Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="badge-no-ai desktop-badge">
            <ShieldCheck size={14} color="var(--primary)" />
            Deterministic NLP Engine
          </div>
          
          <button 
            className="button-primary" 
            onClick={() => handleTabClick('analyzer')}
            style={{ height: '36px', padding: '0 18px', fontSize: '13px' }}
          >
            Start Scan <ChevronRight size={14} />
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          backgroundColor: 'var(--canvas-dark)',
          borderBottom: '1px solid var(--hairline-on-dark)',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 999
        }}>
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                style={{
                  background: isActive ? 'var(--surface-card-dark)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--on-dark)',
                  padding: '14px 18px',
                  fontWeight: 600,
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                  borderRadius: 'var(--rounded-md)',
                  textAlign: 'left',
                  width: '100%',
                  cursor: 'pointer'
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary)' : 'var(--muted)'} />
                {tab.label}
              </button>
            );
          })}

          <div style={{ paddingTop: '12px', borderTop: '1px solid var(--hairline-on-dark)' }}>
            <div className="badge-no-ai" style={{ justifyContent: 'center', width: '100%' }}>
              <ShieldCheck size={14} color="var(--primary)" />
              100% Deterministic NLP
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
