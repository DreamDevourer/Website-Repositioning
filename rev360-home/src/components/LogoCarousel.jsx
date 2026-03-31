import ReactSlick from 'react-slick';
const Slider = ReactSlick.default || ReactSlick;
import { logos } from '../data/logos';

const settings = {
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: true,
  dots: false,
  responsive: [
    { breakpoint: 768, settings: { slidesToShow: 3 } },
    { breakpoint: 480, settings: { slidesToShow: 2 } },
  ],
};

export default function LogoCarousel() {
  return (
    <div className="logo-section">
      <div className="container">
        <span className="light-black-text">Empresas que confiam na nossa tecnologia</span>
        <Slider {...settings}>
          {logos.map((logo, i) => (
            <div key={i} style={{ padding: '0 20px' }}>
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                width="1226"
                height="818"
                style={{ maxWidth: '120px', height: 'auto', margin: '0 auto' }}
              />
            </div>
          ))}
        </Slider>
      </div>
      <hr />
    </div>
  );
}
