import { useState, useEffect, useRef } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        // Near the top — hide
        setVisible(false);
      } else if (y < lastScrollY.current) {
        // Scrolling up (but not at top) — show
        setVisible(true);
      } else {
        // Scrolling down — hide
        setVisible(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`header-block${visible ? ' header-visible' : ' header-hidden'}`}>
      <div className="container">
        <div className="flex">
          <div className="image-logo">
            <a href="/">
              <img
                src="https://rev360.cebra.la/hubfs/Rev360_Guideline_retina-white-01.png"
                alt="Rev360"
                style={{ width: '175px', height: 'auto' }}
              />
            </a>
          </div>
          <div className="nav-menu-desktop">
            <div
              className="hs-menu-wrapper active-branch flyouts hs-menu-flow-horizontal"
              role="navigation"
              aria-label="Navigation Menu"
            >
              <ul role="menu">
                <li className="hs-menu-item hs-menu-depth-1 hs-item-has-children" role="none">
                  <a href="#arquitetura" aria-haspopup="true" aria-expanded="false" role="menuitem">
                    Tecnologia
                  </a>
                  <ul role="menu" className="hs-menu-children-wrapper">
                    <li className="hs-menu-item hs-menu-depth-2" role="none">
                      <a href="#camadas" role="menuitem">Integracoes</a>
                    </li>
                    <li className="hs-menu-item hs-menu-depth-2" role="none">
                      <a href="#camadas" role="menuitem">Regras de Negocio</a>
                    </li>
                    <li className="hs-menu-item hs-menu-depth-2" role="none">
                      <a href="#camadas" role="menuitem">Interfaces</a>
                    </li>
                  </ul>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="#produtos" role="menuitem">Produtos</a>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="https://rev360.cebra.la/quem-somos" role="menuitem" target="_self">
                    Quem Somos
                  </a>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="https://rev360.cebra.la/revpod" role="menuitem" target="_self">
                    RevPod
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <a href="#fale-com-consultor" className="btn cta">Fale conosco</a>
            </div>
          </div>

          {/* Mobile menu */}
          <div className={`nav-menu${menuOpen ? ' active' : ''}`} id="mobileNav">
            <div
              className="hs-menu-wrapper active-branch flyouts hs-menu-flow-horizontal"
              role="navigation"
              aria-label="Navigation Menu"
            >
              <ul role="menu">
                <li className="hs-menu-item hs-menu-depth-1 hs-item-has-children" role="none">
                  <a href="#arquitetura" aria-haspopup="true" aria-expanded="false" role="menuitem">
                    Tecnologia
                  </a>
                  <ul role="menu" className="hs-menu-children-wrapper">
                    <li className="hs-menu-item hs-menu-depth-2" role="none">
                      <a href="#camadas" role="menuitem">Integracoes</a>
                    </li>
                    <li className="hs-menu-item hs-menu-depth-2" role="none">
                      <a href="#camadas" role="menuitem">Regras de Negocio</a>
                    </li>
                    <li className="hs-menu-item hs-menu-depth-2" role="none">
                      <a href="#camadas" role="menuitem">Interfaces</a>
                    </li>
                  </ul>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="#produtos" role="menuitem">Produtos</a>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="https://rev360.cebra.la/quem-somos" role="menuitem" target="_self">
                    Quem Somos
                  </a>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="https://rev360.cebra.la/revpod" role="menuitem" target="_self">
                    RevPod
                  </a>
                </li>
                <li className="hs-menu-item hs-menu-depth-1" role="none">
                  <a href="https://rev360.cebra.la/academy" role="menuitem" target="_self">
                    RevAcademy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <a href="#fale-com-consultor" className="btn cta">Fale conosco</a>
            </div>
          </div>

          {/* Hamburger */}
          <div className="hamburger-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
