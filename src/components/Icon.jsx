const PATHS = {
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  locate: <><circle cx="12" cy="12" r="6" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></>,
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  play: <path d="M8 5.5v13l11-6.5z" />,
  pause: <path d="M9 6v12M15 6v12" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.4 5 12.6 0 18M12 3c-5 5.4-5 12.6 0 18" /></>,
  mail: <path d="M3.5 6h17v12.5h-17zM4 7l8 6 8-6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  sunrise: <><path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 10V3M9 6l3-3 3 3M4.5 12.5L6 14M19.5 12.5L18 14" /></>,
  sunset: <><path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 3v7M9 7l3 3 3-3M4.5 12.5L6 14M19.5 12.5L18 14" /></>,
  drop: <path d="M12 3s6.5 6.8 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 9.8 12 3 12 3z" />,
  wind: <path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2" />,
  cloud: <path d="M7 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.4 1.1A4 4 0 0 1 17.5 19z" />,
  calendar: <path d="M4 6h16v14H4zM4 10.5h16M8 3v4M16 3v4" />,
  gauge: <><path d="M4 18a9 9 0 1 1 16 0M12 14l4-5" /><circle cx="12" cy="14" r="1.5" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>,
  heroWeather: <><path d="M8 3v1.5M3.2 5.2l1.1 1.1M1.5 10H3M12.8 5.2l-1.1 1.1M4.7 12.5a4 4 0 1 1 7-3.8" /><path d="M9.5 20a3.8 3.8 0 0 1-.4-7.6 5.2 5.2 0 0 1 9.9 1A3.3 3.3 0 0 1 18.7 20z" /></>,
}

function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}

export default Icon
