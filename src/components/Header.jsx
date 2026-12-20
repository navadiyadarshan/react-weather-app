import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import LiquidGlass from './LiquidGlass.jsx'
import Logo from './Logo.jsx'
import Notch from './Notch.jsx'
import UnitToggle from './UnitToggle.jsx'
import useScrolled from '../hooks/useScrolled.js'

const LINKS = [
  ['/', 'Home'],
  ['/weather', 'Weather'],
  ['/about', 'About'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
]

// At the top of a page the menu sits in a curved notch. Once the page scrolls, the notch lifts off
// and becomes a pill of liquid glass.
function Header({ unit, onUnitChange }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  const navRef = useRef(null)
  const [pill, setPill] = useState({ x: 0, w: 0, on: false })

  // The small glass pill follows the pointer or focus, then returns to the current page's link.
  const pillTo = (link) => setPill({ x: link.offsetLeft, w: link.offsetWidth, on: true })
  const pillHome = useCallback(() => {
    const current = navRef.current?.querySelector('[aria-current="page"]')
    setPill((p) => (current ? { x: current.offsetLeft, w: current.offsetWidth, on: true } : { ...p, on: false }))
  }, [])

  useEffect(() => {
    const observer = new ResizeObserver(pillHome)
    observer.observe(navRef.current)
    return () => observer.disconnect()
  }, [pathname, pillHome])

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="bar bar-logo">
        <Notch lifted={scrolled} />
        <LiquidGlass className="bar-glass" frost={9} tint={0.7} />
        <Logo onClick={() => setOpen(false)} />
      </div>
      <div className="bar bar-nav">
        <Notch lifted={scrolled} />
        <LiquidGlass className="bar-glass" frost={9} tint={0.7} />
        <nav id="site-nav" ref={navRef} className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Main"
          onMouseLeave={pillHome}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && pillHome()}>
          <span className="nav-pill" aria-hidden="true"
            style={{ width: pill.w, translate: `${pill.x}px 0`, opacity: pill.on ? 1 : 0 }} />
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              onMouseEnter={(e) => pillTo(e.currentTarget)} onFocus={(e) => pillTo(e.currentTarget)}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="bar bar-unit">
        <LiquidGlass className="bar-glass" frost={9} tint={0.7} />
        <UnitToggle unit={unit} onChange={onUnitChange} />
      </div>
      <div className="bar bar-menu">
        <LiquidGlass className="bar-glass" frost={9} tint={0.7} />
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

export default Header
