function Card({ name, look = 'white', wide = false, children }) {
  return (
    <section className={`card card-${look}${wide ? ' card-wide' : ''}`}>
      <h3>{name}</h3>
      {children}
    </section>
  )
}

export default Card
