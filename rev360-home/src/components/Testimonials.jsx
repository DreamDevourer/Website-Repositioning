import { useState, useEffect } from 'react';
import { testimonials } from '../data/testimonials';

const STARS_SRC = 'https://rev360.cebra.la/hs-fs/hubfs/stars.png?width=164&height=30&name=stars.png';

export default function Testimonials() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setSlideIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setSlideIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="section normal-padding" style={{ paddingBottom: '280px' }}>
      <div className="container">
        <div className="centered-block max-50">
          <h1><strong>Resultados Reais:</strong><br />O que Nossos Clientes Dizem</h1>
          <p className="paragrafo">Empresas que confiaram na nossa tecnologia e viram resultados concretos na operacao.</p>
        </div>

        {/* Carousel */}
        <div className="carousel-container">
          <div
            className="carousel-slide"
            style={{ transform: `translateX(${-100 * slideIndex}%)` }}
          >
            {testimonials.map((t, i) => (
              <div className="testimonial" key={i}>
                <div>
                  <h4>
                    <img
                      src={STARS_SRC}
                      width="164"
                      height="30"
                      loading="lazy"
                      alt="5 stars"
                      style={{ height: 'auto', maxWidth: '100%', width: '164px' }}
                    />
                  </h4>
                </div>
                <div>{t.text}</div>
                <div>&nbsp;</div>
                <div><strong>{t.author} | {t.company}</strong></div>
              </div>
            ))}
          </div>
          <button id="prevBtn" onClick={prev}>&#10094;</button>
          <button id="nextBtn" onClick={next}>&#10095;</button>
        </div>

        {/* Badge section */}
        <section className="section">
          <div className="container">
            <div className="centered-box">
              <div className="flex center">
                <span className="light-text centered">Somos uma empresa premiada pelos resultados:</span>
              </div>
            </div>
            <div className="flex center">
              <img
                src="https://rev360.cebra.la/hs-fs/hubfs/elite-horizontal-color-1.webp?width=300&height=103&name=elite-horizontal-color-1.webp"
                alt="HubSpot Elite Partner"
                loading="lazy"
                width="300"
                height="103"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
