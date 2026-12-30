/** Section heading with a connector that slides in and plugs onto the title. */
const SectionTitle = ({ children, wire = 'red' }) => (
  <h2 className="section-title" data-reveal="" style={{ '--wire': `var(--${wire})` }}>
    <span className="plug" aria-hidden="true"/>
    <span className="section-title-text">{children}</span>
  </h2>
);

export default SectionTitle;
