import { useState } from 'react';
import { faqItems } from '../data/faqItems';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="centered-block max-50">
          <h1><strong><img src="https://rev360.cebra.la/hubfs/question-mark.svg" loading="lazy" alt="?" /></strong></h1>
          <h1><strong>Perguntas Frequentes 360</strong></h1>
          <p className="paragrafo min" style={{ fontSize: '20px' }}><span>Respostas para as suas principais duvidas</span></p>
        </div>
        <div className="accordion-block">
          {faqItems.map((item, i) => (
            <div key={i}>
              <button
                className={`accordion${openIndex === i ? ' active' : ''}`}
                onClick={() => toggle(i)}
              >
                {item.question}
              </button>
              <div
                className="panel"
                style={{ maxHeight: openIndex === i ? '500px' : null }}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
