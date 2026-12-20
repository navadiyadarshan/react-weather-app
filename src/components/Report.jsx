import Details from './Details.jsx'
import Forecast from './Forecast.jsx'

function Report({ data, days, unit }) {
  return (
    <>
      <Forecast days={days} forecast={data.forecast} unit={unit} />
      <Details current={data.current} unit={unit} />
    </>
  )
}

export default Report
