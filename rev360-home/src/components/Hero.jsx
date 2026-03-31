import { useState } from 'react';

const tabs = [
  {
    id: 0,
    label: 'Integracoes',
    icon: 'fa-solid fa-plug',
    iconBg: 'rgba(73,197,220,0.15)',
    iconColor: '#2A9BB8',
    accentColor: '#49C5DC',
    desc: 'Conectamos a HubSpot com ERPs, WhatsApp e APIs externas',
  },
  {
    id: 1,
    label: 'Regras de Negocio',
    icon: 'fa-solid fa-gears',
    iconBg: 'rgba(253,193,0,0.15)',
    iconColor: '#D4A000',
    accentColor: '#FDC100',
    desc: 'Processamos logica complexa que vai alem dos workflows nativos',
  },
  {
    id: 2,
    label: 'Interfaces',
    icon: 'fa-solid fa-display',
    iconBg: 'rgba(62,155,188,0.15)',
    iconColor: '#2A7A96',
    accentColor: '#3E9BBC',
    desc: 'Entregamos experiencias customizadas para cada persona',
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const current = tabs[activeTab];

  return (
    <section className="hero-section">
      <div className="hero-bg-orbs"></div>
      <div className="hero-grid"></div>
      <div className="hero-particles">
        <span className="hero-particle" style={{ width: '3px', height: '3px', left: '12%', bottom: '-10%', animationDuration: '18s', animationDelay: '0s' }}></span>
        <span className="hero-particle" style={{ width: '2px', height: '2px', left: '28%', bottom: '-5%', animationDuration: '22s', animationDelay: '3s' }}></span>
        <span className="hero-particle" style={{ width: '3px', height: '3px', left: '45%', bottom: '-8%', animationDuration: '16s', animationDelay: '7s' }}></span>
        <span className="hero-particle" style={{ width: '2px', height: '2px', left: '62%', bottom: '-12%', animationDuration: '24s', animationDelay: '2s' }}></span>
        <span className="hero-particle" style={{ width: '4px', height: '4px', left: '78%', bottom: '-6%', animationDuration: '20s', animationDelay: '5s' }}></span>
        <span className="hero-particle" style={{ width: '2px', height: '2px', left: '88%', bottom: '-10%', animationDuration: '26s', animationDelay: '8s' }}></span>
        <span className="hero-particle" style={{ width: '3px', height: '3px', left: '35%', bottom: '-15%', animationDuration: '19s', animationDelay: '11s' }}></span>
        <span className="hero-particle" style={{ width: '2px', height: '2px', left: '55%', bottom: '-3%', animationDuration: '21s', animationDelay: '14s' }}></span>
      </div>
      <div className="simbolic-hero-padding">
      <div className="hero-rounded-container">
        <div className="hero-orbits">
          <div className="hero-orbit hero-orbit-1"></div>
          <div className="hero-orbit hero-orbit-2"></div>
          <div className="hero-orbit hero-orbit-3"></div>
          <div className="hero-orbit hero-orbit-4"></div>
        </div>
          <div className="container" style={{ maxWidth: '960px' }}>
            
            <div className="image-logo-hero">
            <a href="/">
              <img
                src="https://rev360.cebra.la/hubfs/Rev360_Guideline_retina-white-01.png"
                alt="Rev360"
                style={{ width: '175px', height: 'auto' }}
              />
            </a>
          </div>

          {/* Headline */}
          <h1 className="hero-headline hero-anim hero-anim-2">
            Construimos tecnologia<br />
            <em>ao redor da HubSpot</em><br />
            para escalar sua operacao
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle hero-anim hero-anim-3">A HubSpot e o nosso engine central {'\u2014'} nos construimos as camadas de tecnologia que expandem suas capacidades e escalam sua operacao.</p>

          {/* CTAs */}
          <div className="hero-cta hero-anim hero-anim-5">
            <a href="#arquitetura" className="btn outlined">Nossa Arquitetura</a>
            <a href="#fale-com-consultor" className="btn cta">Fale conosco</a>
          </div>

        </div>
        </div>
        </div>

      {/* Tabbed container — floating between hero and next section */}
      <div className="hero-tabbed-container hero-anim hero-anim-4">
        <div className="hero-tab-bar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`hero-tab${activeTab === tab.id ? ' hero-tab--active' : ''}`}
              data-tab={tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={tab.icon}></i>
              {tab.label}
            </button>
          ))}
        </div>
        <div className="hero-tab-content">
          <div className="hero-tab-panel" key={activeTab}>
            <div className="hero-tab-panel-icon" style={{ background: current.iconBg }}>
              <i className={current.icon} style={{ color: current.iconColor }}></i>
            </div>
            <div className="hero-tab-panel-name">{current.label}</div>
            <div className="hero-tab-panel-desc">{current.desc}</div>
            <a href="#camadas" className="hero-tab-panel-link">
              Saiba mais <i className="fa-solid fa-arrow-right" style={{ marginLeft: '4px', fontSize: '12px' }}></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
