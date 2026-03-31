export default function SectionWrapper({ children, className = '', style = {} }) {
  return (
    <div className={`row-fluid-wrapper dnd-section ${className}`} style={style}>
      <div className="row-fluid">
        <div
          className="span12 widget-span widget-type-cell dnd-column"
          style={{ padding: 0 }}
          data-widget-type="cell"
          data-x="0"
          data-w="12"
        >
          <div className="row-fluid-wrapper dnd-row">
            <div className="row-fluid">
              <div
                className="span12 widget-span widget-type-custom_widget dnd-module"
                data-widget-type="custom_widget"
                data-x="0"
                data-w="12"
              >
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
