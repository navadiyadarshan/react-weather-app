function SectionTitle({ label, title, children }) {
  return (
    <div className="section-title">
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

export default SectionTitle
