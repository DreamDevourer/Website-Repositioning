import { products } from '../data/products';
import ProductCard from './ProductCard';

export default function Products() {
  return (
    <section className="section" id="produtos">
      <div className="container">
        <div className="max-60" style={{ marginBottom: '30px' }}>
          <h1>
            <strong>Produtos e Frentes</strong> de Desenvolvimento
          </h1>
          <p className="paragrafo" style={{ fontSize: '20px' }}>
            Solucoes que ja estamos construindo {'\u2014'} e que podem ser ativadas para a sua operacao.
          </p>
        </div>
      </div>
      <div className="container">
        <div className="flex wrapper tablet-row column-on-mobile">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              icon={product.icon}
              title={product.title}
              badge={product.badge}
              description={product.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
