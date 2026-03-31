export default function ProductCard({ icon, title, badge, description }) {
  return (
    <div className="content-block">
      <div className="product-icon">
        <i className={icon}></i>
      </div>
      <h5 className="title">
        <strong>{title}</strong>
        {badge && (
          <>
            {' '}
            <span className="badge-active">{'\u25CF'} {badge}</span>
          </>
        )}
      </h5>
      <p className="paragrafo min">{description}</p>
    </div>
  );
}
