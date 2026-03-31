import { useState, useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { layers } from '../data/layers';
import Satellite from './Satellite';

export default function OrbitalEngine() {
  const [activeLayer, setActiveLayer] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const systemRef = useRef(null);
  const inView = useInView(systemRef);

  const selectLayer = (n) => {
    setActiveLayer(Number(n));
  };

  const getOrbitClassName = (i) => {
    const layerNum = i + 1;
    const base = `orbit orbit-${layerNum}`;
    if (layerNum === activeLayer) return `${base} highlighted`;
    return `${base} dimmed`;
  };

  return (
    <section className="orbital-section" id="arquitetura">

      {/* Ambient particles */}
      <div className="orbital-particle"></div>
      <div className="orbital-particle"></div>
      <div className="orbital-particle"></div>
      <div className="orbital-particle"></div>
      <div className="orbital-particle"></div>

      <div className="container">
        <div className="orbital-header">
          <span className="section-label">REV360 {'\u00B7'} Arquitetura de Produto</span>
          <h1><strong>Tres camadas de tecnologia</strong> que expandem a HubSpot</h1>
          <p className="paragrafo" style={{ fontSize: '19px' }}>A HubSpot fornece o motor de CRM, automacao e dados. A REV360 constroi tres camadas de tecnologia ao redor {'\u2014'} cada uma resolve um tipo diferente de desafio.</p>
        </div>

        {/* Orbital Visualization */}
        <div className="orbital-stage">
          <div
            className={`orbital-system${inView ? ' in-view' : ''}${isPaused ? ' paused' : ''}`}
            ref={systemRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >

            {/* Central Planet: HubSpot */}
            <div className="orbital-center">
              <span className="center-label">Engine Central</span>
              <span className="center-title">HubSpot</span>
            </div>

            {/* Orbits */}
            {layers.map((layer, i) => (
              <div className={getOrbitClassName(i)} key={i}>
                {layer.satellites.map((sat, j) => (
                  <Satellite
                    key={j}
                    className={sat.className}
                    dataLayer={i + 1}
                    title={sat.title}
                    icon={sat.icon}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectLayer(i + 1);
                    }}
                  />
                ))}
              </div>
            ))}

          </div>

          {/* Layer Selector Tabs */}
          <div className="layer-selector">
            {layers.map((layer, i) => (
              <button
                key={i}
                className={`layer-tab${activeLayer === i + 1 ? ' active' : ''}`}
                data-layer={i + 1}
                onClick={() => selectLayer(i + 1)}
              >
                <i className={layer.icon} style={{ marginRight: '6px' }}></i> {layer.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Detail Panels */}
        <div className="orbital-details" id="camadas">
          {layers.map((layer, i) => (
            <div
              key={i}
              className={`layer-detail layer-detail-${i + 1}${activeLayer === i + 1 ? ' active' : ''}`}
            >
              <div className="layer-detail-inner">
                <div className="layer-detail-header">
                  <div className="layer-icon"><i className={layer.icon}></i></div>
                  <div>
                    <div className="layer-number">{layer.number}</div>
                    <h4><strong>{layer.title}</strong></h4>
                  </div>
                </div>
                <p
                  className="paragrafo min"
                  dangerouslySetInnerHTML={{ __html: layer.description }}
                />
                <div className="layer-what">
                  <div className="layer-what-title">O que essa camada faz</div>
                  <ul>
                    {layer.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
                {layer.frentes && (
                  <p
                    className="paragrafo min frentes-text"
                    dangerouslySetInnerHTML={{ __html: layer.frentes }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
