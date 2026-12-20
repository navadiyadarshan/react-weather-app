function UnitToggle({ unit, onChange }) {
  return (
    <div className="unit-toggle" role="group" aria-label="Temperature unit">
      {[['C', 'Celsius'], ['F', 'Fahrenheit']].map(([value, name]) => (
        <button key={value} type="button" aria-label={name} aria-pressed={unit === value}
          onClick={() => onChange(value)}>
          °{value}
        </button>
      ))}
    </div>
  )
}

export default UnitToggle
