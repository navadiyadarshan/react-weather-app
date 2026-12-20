import { useRef, useState } from 'react'
import { SITE_NAME } from '../../config.js'
import useInView from '../../hooks/useInView.js'
import Icon from '../Icon.jsx'
import WeatherIcon from '../WeatherIcon.jsx'

const STEPS = [
  ['pin', 'Enter a city', 'Type a name, or let the site use your current location.'],
  ['cloud', 'See the weather now', 'The report opens with the temperature and the sky.'],
  ['sunrise', 'Check today’s details', 'Sunrise, sunset, humidity, wind, cloud cover and pressure.'],
  ['calendar', 'Open a day ahead', 'Pick a day in the forecast to see it in 3-hour steps.'],
]

const DETAILS = [['sunrise', '7:10 AM'], ['sunset', '6:01 PM'], ['drop', '48%'], ['wind', '11 km/h']]
const DAYS = [['Fri', '01d', '32°'], ['Sat', '02d', '30°'], ['Sun', '10d', '25°'], ['Mon', '03d', '27°']]

const SCREENS = [
  <div key="search" className="screen-search">
    <div>
      <Icon name="pin" size={20} />
      <span className="typed" role="img" aria-label="Surat">{[...'Surat'].map((letter, i) => <i key={i} style={{ '--i': i }}>{letter}</i>)}</span>
      <span className="caret" />
    </div>
    <span>Check weather <Icon name="arrow" size={18} /></span>
  </div>,
  <div key="now" className="screen-now">
    <WeatherIcon code="01d" size={120} />
    <b>31°</b>
    <span>Clear sky</span>
  </div>,
  <div key="details" className="screen-details">
    {DETAILS.map(([icon, value], i) => <div key={icon} style={{ '--i': i }}><Icon name={icon} size={26} />{value}</div>)}
  </div>,
  <div key="days" className="screen-days">
    {DAYS.map(([day, icon, temp], i) => <div key={day} style={{ '--i': i }}><span>{day}</span><WeatherIcon code={icon} size={32} /><b>{temp}</b></div>)}
  </div>,
]

function HowItWorks() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const screen = useRef(null)
  const inView = useInView(screen)

  // Choosing a step stops the demo there.
  const choose = (i) => {
    setStep(i)
    setPlaying(false)
  }

  const renderStep = (i) => {
    const [icon, title, text] = STEPS[i]
    return (
      <button key={title} type="button" className="step" aria-pressed={step === i} onClick={() => choose(i)}>
        <span className="step-icon"><Icon name={icon} /></span>
        <strong>{i + 1}. {title}</strong>
        <span>{text}</span>
        {step === i && <span className="step-progress" onAnimationEnd={() => setStep((i + 1) % STEPS.length)} />}
      </button>
    )
  }

  return (
    <div className={`how${playing ? '' : ' is-paused'}${inView ? '' : ' is-away'}`}>
      <div className="how-steps">{[0, 1].map(renderStep)}</div>
      <figure className="screen" ref={screen}>
        <div className="screen-body"><strong>{step === 0 ? SITE_NAME : 'Surat, IN'}</strong>{SCREENS[step]}</div>
        <figcaption>
          Example with sample numbers
          <button type="button" aria-label={playing ? 'Pause the demo' : 'Play the demo'} onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? 'pause' : 'play'} size={20} />
          </button>
        </figcaption>
      </figure>
      <div className="how-steps">{[2, 3].map(renderStep)}</div>
    </div>
  )
}

export default HowItWorks
