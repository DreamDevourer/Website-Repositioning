export default function Footer() {
  return (
    <section className="section footer">
      <div className="container">
        <div className="flex">
          <div className="image-logo">
            <img
              src="https://rev360.cebra.la/hubfs/logo-oficial.svg"
              alt="Rev360"
              loading="lazy"
              width="264"
              height="66"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          </div>
        </div>
        <div className="mt-30">
          <div className="flex first-start column-on-mobile">
            <div className="footer-column">
              <h6>
                <strong><span style={{ color: '#ffffff' }}>Mapa do Site</span></strong>
              </h6>
              <ul className="footer-list">
                <li className="list-item-footer">
                  <a href="#arquitetura" className="link-footer">Tecnologia</a>
                </li>
                <li className="list-item-footer">
                  <a href="#produtos" className="link-footer">Produtos</a>
                </li>
                <li className="list-item-footer">
                  <a href="https://rev360.cebra.la/quem-somos" className="link-footer" rel="noopener">
                    Quem Somos
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h6>
                <strong><span style={{ color: '#ffffff' }}>Tecnologia</span></strong>
              </h6>
              <ul className="footer-list">
                <li className="list-item-footer">
                  <a href="#camadas" className="link-footer">Integracoes</a>
                </li>
                <li className="list-item-footer">
                  <a href="#camadas" className="link-footer">Regras de Negocio</a>
                </li>
                <li className="list-item-footer">
                  <a href="#camadas" className="link-footer">Interfaces</a>
                </li>
                <li className="list-item-footer">
                  <a href="https://rev360.cebra.la/rev360-implementacao-hubspot" className="link-footer" rel="noopener">
                    Implementacao HubSpot
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h6>
                <strong><span style={{ color: '#ffffff' }}>Siga nas Redes</span></strong>
              </h6>
              <ul className="footer-list">
                <li className="list-item-footer">
                  <a href="https://www.instagram.com/rev360bycebra/" className="link-footer" rel="noopener">
                    Instagram
                  </a>
                </li>
                <li className="list-item-footer">
                  <a href="https://www.linkedin.com/company/rev-360" className="link-footer" rel="noopener">
                    Linkedin
                  </a>
                </li>
                <li className="list-item-footer">
                  <a href="https://open.spotify.com/show/0OKDzCDTtcYDLgKzRkbvfx" className="link-footer" rel="noopener">
                    Spotify
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <div className="flex space-even row-on-mobile">
                <img
                  src="https://rev360.cebra.la/hs-fs/hubfs/elite-horizontal-color.webp?width=260&height=89&name=elite-horizontal-color.webp"
                  width="260"
                  height="89"
                  loading="lazy"
                  alt="HubSpot Elite Partner"
                  style={{ height: 'auto', maxWidth: '100%', width: '260px' }}
                  className="badge"
                />
              </div>
            </div>
          </div>
        </div>
        <hr className="white-hr" />
        <div className="flex column-on-mobile">
          <div>
            <img
              src="https://rev360.cebra.la/hubfs/r-branco-icon.svg"
              alt="R"
              loading="lazy"
              width="43"
              height="43"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          </div>
          <div>
            <span className="light-grey-text min">
              Rev360 by Cebra 2026 {'\u00A9'} Todos os direitos reservados.
            </span>
          </div>
          <div className="flex row-on-mobile-v2">
            <a href="https://open.spotify.com/show/0OKDzCDTtcYDLgKzRkbvfx" className="social-links">
              <img
                src="https://rev360.cebra.la/hubfs/Spotify.svg"
                alt="Spotify"
                loading="lazy"
                width="30"
                height="30"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </a>
            <a href="https://www.instagram.com/rev360bycebra/" className="social-links">
              <img
                src="https://rev360.cebra.la/hubfs/Instagram.svg"
                alt="Instagram"
                loading="lazy"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </a>
            <a href="https://www.linkedin.com/company/rev-360/" className="social-links">
              <img
                src="https://rev360.cebra.la/hubfs/LinkedIn.svg"
                alt="LinkedIn"
                loading="lazy"
                width="28"
                height="28"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
