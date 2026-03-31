import { useEffect } from 'react';

export default function CtaForm() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//js.hsforms.net/forms/embed/v2.js';
    script.charset = 'utf-8';
    script.addEventListener('load', () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          region: 'na1',
          portalId: '2085801',
          formId: 'a9b91a14-41ea-4bbf-8c2d-622a4c3fdb16',
          target: '#hubspot-form-container',
        });
      }
    });
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  return (
    <section className="section cta-blue-section">
      <div className="maxmin-container">
        <div style={{ padding: '0px' }} id="fale-com-consultor">
          <h1><span style={{ color: '#ffffff' }}><strong>Pronto para construir tecnologia ao redor da HubSpot?</strong></span></h1>
          <p className="paragrafo"><span>Nossa equipe de arquitetos e desenvolvedores esta pronta para projetar a solucao ideal para a sua operacao. Fale com a gente.</span></p>
          <p className="paragrafo">&nbsp;</p>
        </div>
        <div className="form-block">
          <div className="form-style">
            <div id="hubspot-form-container"></div>
          </div>
        </div>
      </div>
      <img src="https://rev360.cebra.la/hubfs/r-trans-big-bg-1.svg" alt="" loading="lazy" width="533" height="599" style={{ maxWidth: '100%', height: 'auto' }} className="black-cta-section-bg" />
    </section>
  );
}
