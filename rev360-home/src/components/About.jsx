export default function About() {
  return (
    <section className="section big-black">
      <div className="container">
        <div className="max-70">
          <h1>
            <span style={{ color: '#ffffff' }}>
              <strong>Rev360:</strong><br />
              Tecnologia e Expertise em HubSpot
            </span>
          </h1>
          <p className="paragrafo min" style={{ fontSize: '20px' }}>
            <span>
              A Rev360 nasceu da juncao das operacoes da Crafted e Cebra, empresas premiadas pela HubSpot. Hoje, somos uma empresa de tecnologia que constroi solucoes ao redor do ecossistema HubSpot {'\u2014'} da integracao com ERPs brasileiros a interfaces personalizadas para cada persona da sua empresa.
            </span>
          </p>
        </div>
        <div className="mt-30">
          <div className="flex column-on-mobile">
            <div className="image-block">
              <img
                src="https://rev360.cebra.la/hs-fs/hubfs/Group%2017.jpg?width=479&height=609&name=Group%2017.jpg"
                alt="Rev360 Team"
                loading="lazy"
                width="479"
                height="609"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
            <div className="list-block max-50">
              <div className="flex first-start column-on-mobile">
                <div className="icon-block">
                  <img
                    src="https://rev360.cebra.la/hubfs/icon-list-1.svg"
                    alt="Inovacao"
                    loading="lazy"
                    width="78"
                    height="78"
                    style={{ maxWidth: '100%', height: 'auto' }}
                  />
                </div>
                <div className="flex column column-on-mobile">
                  <h4><span style={{ color: '#ffffff' }}>Inovacao em Produto</span></h4>
                  <p className="paragrafo min" style={{ fontSize: '18px' }}>
                    <span>
                      Desenvolvemos produtos proprios {'\u2014'} do Sales Cockpit ao Portal de Autoatendimento {'\u2014'} usando a HubSpot como engine central e expandindo suas capacidades com tecnologia proprietaria.
                    </span>
                  </p>
                </div>
              </div>
              <hr className="white-hr" />
              <div className="flex first-start column-on-mobile">
                <div className="icon-block">
                  <img
                    src="https://rev360.cebra.la/hubfs/icon-list-2.svg"
                    alt="Excelencia"
                    loading="lazy"
                    width="78"
                    height="78"
                    style={{ maxWidth: '100%', height: 'auto' }}
                  />
                </div>
                <div className="flex column column-on-mobile">
                  <h4><span style={{ color: '#ffffff' }}>Excelencia Comprovada</span></h4>
                  <p className="paragrafo min" style={{ fontSize: '18px' }}>
                    <span>
                      Parceiro Elite HubSpot com premiacoes em 2022 e 2023. Nosso time reune especialistas em API HubSpot, integracoes e arquitetura de solucoes na America Latina.
                    </span>
                  </p>
                </div>
              </div>
              <hr className="white-hr" />
              <div className="flex first-start column-on-mobile">
                <div className="icon-block">
                  <img
                    src="https://rev360.cebra.la/hubfs/icon-list-3.svg"
                    alt="Arquitetura"
                    loading="lazy"
                    width="78"
                    height="77"
                    style={{ maxWidth: '100%', height: 'auto' }}
                  />
                </div>
                <div className="flex column column-on-mobile">
                  <h4><span style={{ color: '#ffffff' }}>Arquitetura de Solucoes</span></h4>
                  <p className="paragrafo min" style={{ fontSize: '18px' }}>
                    <span>
                      Projetamos e construimos a arquitetura completa: integracoes com sistemas existentes, camada de regras de negocio e interfaces que entregam dados certos para as pessoas certas.
                    </span>
                  </p>
                </div>
              </div>
              <div className="btn-block left">
                <a href="/quem-somos" className="btn outlined">Sobre Nos</a>
              </div>
              <img
                src="https://rev360.cebra.la/hubfs/r-bg-sectiob-white.svg"
                alt=""
                loading="lazy"
                width="179"
                height="531"
                style={{ maxWidth: '100%', height: 'auto' }}
                className="r-absolute"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
