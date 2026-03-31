import Header from './components/Header';
import Hero from './components/Hero';
import LogoCarousel from './components/LogoCarousel';
import OrbitalEngine from './components/OrbitalEngine';
import Products from './components/Products';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Faq from './components/Faq';
import CtaForm from './components/CtaForm';
import Footer from './components/Footer';
import SectionWrapper from './components/SectionWrapper';

export default function App() {
  return (
    <div className="body-wrapper hs-content-id-new hs-site-page page">

      {/* Header */}
      <div className="container-fluid">
        <div className="row-fluid-wrapper">
          <div className="row-fluid">
            <div className="span12 widget-span widget-type-cell" data-widget-type="cell" data-x="0" data-w="12">
              <SectionWrapper style={{ padding: 0 }}>
                <Header />
              </SectionWrapper>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="body-container-wrapper">
        <div className="container-fluid body-container body-container--landing-page">
          <div className="row-fluid-wrapper">
            <div className="row-fluid">
              <div className="span12 widget-span widget-type-cell" data-widget-type="cell" data-x="0" data-w="12">

                {/* Hero */}
                <SectionWrapper style={{ padding: 0, background: 'none', marginTop: '-80px' }}>
                  <Hero />
                </SectionWrapper>

                {/* Logo Carousel */}
                <SectionWrapper style={{ padding: 0 }}>
                  <LogoCarousel />
                </SectionWrapper>

                {/* Orbital Engine */}
                <SectionWrapper style={{ padding: 0 }}>
                  <OrbitalEngine />
                </SectionWrapper>

                {/* Products */}
                <SectionWrapper style={{ padding: '40px 0', background: '#ffffff' }}>
                  <Products />
                </SectionWrapper>

                {/* Stats */}
                <SectionWrapper style={{ padding: '40px 0' }}>
                  <Stats />
                </SectionWrapper>

                {/* Testimonials */}
                <SectionWrapper style={{ padding: 0 }}>
                  <Testimonials />
                </SectionWrapper>

                {/* About */}
                <SectionWrapper style={{ padding: 0 }}>
                  <About />
                </SectionWrapper>

                {/* CTA */}
                <SectionWrapper style={{ padding: 0 }}>
                  <CtaForm />
                </SectionWrapper>

              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="container-fluid">
        <div className="row-fluid-wrapper">
          <div className="row-fluid">
            <div className="span12 widget-span widget-type-cell" data-widget-type="cell" data-x="0" data-w="12">
              <SectionWrapper style={{ padding: 0 }}>
                <Footer />
              </SectionWrapper>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
