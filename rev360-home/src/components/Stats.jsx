export default function Stats() {
  return (
    <section className="section light-grey">
      <div className="container">
        <div className="centered-block max-50">
          <h1>
            Tecnologia e CRM:<br />
            <strong>Os numeros que comprovam</strong>
          </h1>
          <p className="paragrafo">
            O CRM e o coracao das operacoes empresariais modernas {'\u2014'} e a tecnologia ao redor dele e o que transforma dados em resultados:
          </p>
        </div>
        <div className="fullwidthimage">
          <img
            src="https://rev360.cebra.la/hs-fs/hubfs/fullwidth-1.jpg?width=1362&height=314&name=fullwidth-1.jpg"
            alt="CRM Stats"
            loading="lazy"
            width="1362"
            height="314"
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </div>
        <div className="flex wrapper column-on-mobile">
          <div className="content-box no-border">
            <h4 style={{ fontWeight: 500 }}>
              <strong>
                60% dos profissionais afirmam que o
                <span style={{ color: '#49c5dc' }}> CRM e mais crucial para alcancar metas de vendas e marketing</span>
                {' '}do que ha cinco anos.
              </strong>
            </h4>
            <p className="light-black-text left"><span>State of CRM 2024</span></p>
          </div>
          <div className="content-box no-border">
            <h4 style={{ fontWeight: 500 }}>
              <strong>
                6 em cada 10 respondentes
                <span style={{ color: '#49c5dc' }}> priorizam usar o CRM como um hub</span>
                {' '}centralizado para comunicacao
              </strong>
            </h4>
            <p className="light-black-text left"><span>State of CRM 2024</span></p>
          </div>
          <div className="content-box no-border">
            <h4 style={{ fontWeight: 500 }}>
              <strong>
                46% dos entrevistados destacam{' '}
                <span style={{ color: '#49c5dc' }}>a automacao de marketing e o email marketing</span>
                {' '}como as principais tecnologias integradas ao CRM
              </strong>
            </h4>
            <p className="light-black-text left">State of CRM 2024</p>
          </div>
        </div>
        <div className="centered-box">
          <div className="flex center column-on-mobile">
            <a href="#fale-com-consultor" className="btn outlined black">Falar com Especialista</a>
          </div>
        </div>
      </div>
    </section>
  );
}
