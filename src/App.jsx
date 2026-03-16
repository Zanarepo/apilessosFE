import { useState } from 'react'
import CourseOutline from './components/CourseOutline'
import ModuleExplainer from './components/ModuleExplainer'
import PasswordBank from './components/PasswordBank';

// Technical PM Learning Modules
import TechnicalFluencyLesson from './components/TechnicalFluencyLesson';
import SystemArchitectureLesson from './components/SystemArchitectureLesson';
import TechnicalDocsLesson from './components/TechnicalDocsLesson';
import DevCollaborationLesson from './components/DevCollaborationLesson';
import ApiGitHubLesson from './components/ApiGitHubLesson';
import ApiVersioningLesson from './components/ApiVersioningLesson';
import ProductDiscoveryLesson from './components/ProductDiscoveryLesson';
import AnalyticalSkillsLesson from './components/AnalyticalSkillsLesson';
import ProductStrategyLesson from './components/ProductStrategyLesson';
import ProductExecutionLesson from './components/ProductExecutionLesson';
import StakeholderCommunicationLesson from './components/StakeholderCommunicationLesson';

import './App.css'

function App() {
  const [activeModule, setActiveModule] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);

  const modules = [
    { id: 26, name: "Technical Fluency", icon: "🧠" },
    { id: 27, name: "System Architecture", icon: "🔌" },
    { id: 28, name: "Technical Docs", icon: "📝" },
    { id: 29, name: "Dev Collaboration", icon: "🤝" },
    { id: 30, name: "API Testing & GitHub", icon: "🔬" },
    { id: 31, name: "API Versioning & Auth", icon: "🚕" },
    { id: 34, name: "Product Discovery", icon: "🔍" },
    { id: 35, name: "Analytical Skills", icon: "📊" },
    { id: 36, name: "Product Strategy", icon: "🗺️" },
    { id: 37, name: "Product Execution", icon: "⚙️" },
    { id: 38, name: "Stakeholder Communication", icon: "🤝" },
  ];

  const handleModuleSelect = (id) => {
    setActiveModule(id);
    if (window.innerWidth <= 768) setIsSidebarOpen(false); // Close on mobile after click
  };

  const renderContent = () => {
    if (!activeModule || activeModule === 'home') return <CourseOutline onSelectModule={handleModuleSelect} modules={modules} />;

    return (
      <ModuleExplainer moduleId={activeModule}>
        {activeModule === 26 && <TechnicalFluencyLesson />}
        {activeModule === 27 && <SystemArchitectureLesson />}
        {activeModule === 28 && <TechnicalDocsLesson />}
        {activeModule === 29 && <DevCollaborationLesson />}
        {activeModule === 30 && <ApiGitHubLesson />}
        {activeModule === 31 && <ApiVersioningLesson />}
        {activeModule === 34 && <ProductDiscoveryLesson />}
        {activeModule === 35 && <AnalyticalSkillsLesson />}
        {activeModule === 36 && <ProductStrategyLesson />}
        {activeModule === 37 && <ProductExecutionLesson />}
        {activeModule === 38 && <StakeholderCommunicationLesson />}

        {/* Fallback for new/undefined modules */}
        {((activeModule < 26 || activeModule > 31) && (activeModule < 34 || activeModule > 38)) && (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🚧</div>
            <h2>Module {activeModule}: Not Available</h2>
            <p>Please select a module from the sidebar.</p>
          </div>
        )}
      </ModuleExplainer>
    );
  };

  const renderNavButtons = () => {
    let currentId = activeModule === 'home' ? null : activeModule;
    let prevId = null;
    let nextId = null;

    if (currentId !== null) {
      const idx = modules.findIndex(m => m.id === currentId);
      if (idx > 0) prevId = modules[idx - 1].id;
      else prevId = 'home';

      if (idx < modules.length - 1) nextId = modules[idx + 1].id;
    } else {
      nextId = 26;
    }

    return (
      <div style={{ display: 'flex', gap: '10px' }}>
        {prevId !== null && (
          <button onClick={() => { handleModuleSelect(prevId); window.scrollTo(0, 0); }} style={navBtnStyle}>
            ⬅ Prev
          </button>
        )}

        {nextId !== null && (
          <button onClick={() => { handleModuleSelect(nextId); window.scrollTo(0, 0); }} style={navBtnStyle}>
            Next ➡
          </button>
        )}
      </div>
    );
  };

  const navBtnStyle = {
    padding: '8px 16px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    backgroundColor: '#fff',
    color: '#1a237e',
    border: '1px solid #1a237e',
    borderRadius: '20px',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'all 0.2s'
  };

  return (
    <div className="app-container">
      {/* MOBILE HEADER / TOGGLE */}
      <div className="mobile-header">
        <button className="menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>☰</button>
        <div className="mobile-logo">🚀 TPM Standalone</div>
      </div>

      {/* SIDEBAR NAVIGATION */}
      <nav className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="logo-container">
          <div className="logo" onClick={() => handleModuleSelect('home')}>🚀 TPM Standalone</div>
          <button className="close-btn" onClick={() => setIsSidebarOpen(false)}>×</button>
        </div>

        <ul className="nav-links">
          <li
            className={activeModule === 'home' ? 'active' : ''}
            onClick={() => handleModuleSelect('home')}
          >
            📋 Course Outline
          </li>

          {modules.map(m => (
            <li
              key={m.id}
              className={activeModule === m.id ? 'active' : ''}
              onClick={() => handleModuleSelect(m.id)}
            >
              <span style={{ marginRight: '10px' }}>{m.icon}</span>
              Module {m.id}: {m.name}
            </li>
          ))}
        </ul>
      </nav>

      {isSidebarOpen && <div className="overlay" onClick={() => setIsSidebarOpen(false)}></div>}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <header style={{
          height: '60px',
          background: 'white',
          borderBottom: '1px solid #ddd',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          flexShrink: 0,
          zIndex: 800
        }}>
          <div style={{ width: '50px' }}>
            {!isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(true)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#1a237e' }}>☰</button>
            )}
          </div>
          {renderNavButtons()}
        </header>

        <main className="main-content" style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
          {renderContent()}
        </main>
      </div>

      <PasswordBank />
    </div>
  )
}

export default App
