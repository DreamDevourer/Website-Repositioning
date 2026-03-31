export default function Satellite({ className = '', dataLayer, title, icon, onClick }) {
  return (
    <div className={`satellite ${className}`} data-layer={dataLayer} title={title} onClick={onClick}>
      <span className="sat-panel-l"></span>
      <span className="sat-body"><i className={icon}></i></span>
      <span className="sat-panel-r"></span>
    </div>
  );
}
