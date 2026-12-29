import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  AUTHOR_NAME,
  BRAND_SEAL,
  EXTRA_NAV,
  LEARN_NAV,
  SECTIONS,
  SITE_NAME,
} from '../data/site'
import { readQuietMode, writeQuietMode } from '../lib/quietMode'
import { assetUrl } from '../lib/asset'
import { Disclaimer } from './Disclaimer'

export function Layout() {
  const [quiet, setQuiet] = useState(() => readQuietMode())

  useEffect(() => {
    writeQuietMode(quiet)
  }, [quiet])

  function toggleQuiet() {
    const next = !quiet
    setQuiet(next)
    writeQuietMode(next)
  }

  return (
    <div className="page">
      <div className="site-backdrop" aria-hidden="true" />
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="header-top">
            <NavLink to="/" className="brand">
              <img
                className="brand-logo"
                src={assetUrl('images/guia-azul-logo.jpg')}
                alt=""
                width={52}
                height={52}
              />
              <span>
                <strong>{SITE_NAME}</strong>
                <small>{BRAND_SEAL}</small>
              </span>
            </NavLink>
            <button
              type="button"
              className={quiet ? 'quiet-toggle is-on' : 'quiet-toggle'}
              aria-pressed={quiet}
              aria-label="Modo lectura tranquila"
              onClick={toggleQuiet}
            >
              <span className="quiet-label-full">Modo lectura tranquila</span>
              <span className="quiet-label-short">Lectura tranquila</span>
            </button>
          </div>
          <nav className="site-nav" aria-label="Secciones principales">
            <div className="nav-cluster">
              <p className="nav-label">Guías</p>
              <div className="nav-links">
                {SECTIONS.map((section) => (
                  <NavLink key={section.id} to={section.path}>
                    {section.shortTitle}
                  </NavLink>
                ))}
              </div>
            </div>
            <div className="nav-cluster">
              <p className="nav-label">Aprender y preguntar</p>
              <div className="nav-links">
                {LEARN_NAV.map((item) => (
                  <NavLink key={item.path} to={item.path}>
                    {item.shortTitle}
                  </NavLink>
                ))}
                {EXTRA_NAV.map((item) => (
                  <NavLink key={item.path} to={item.path}>
                    {item.shortTitle}
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </header>
      <main id="contenido">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand-block">
            <img
              className="brand-logo"
              src={assetUrl('images/guia-azul-logo.jpg')}
              alt=""
              width={48}
              height={48}
            />
            <div>
              <p className="footer-brand">{SITE_NAME}</p>
              <p>{BRAND_SEAL}</p>
              <p>
                Creada por {AUTHOR_NAME}, desde Canarias, tío de un niño autista
                de cuatro años.
              </p>
            </div>
          </div>
          <nav aria-label="Pie de página">
            {SECTIONS.map((section) => (
              <NavLink key={section.id} to={section.path}>
                {section.title}
              </NavLink>
            ))}
            {LEARN_NAV.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.title}
              </NavLink>
            ))}
            {EXTRA_NAV.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.title}
              </NavLink>
            ))}
          </nav>
          <Disclaimer compact />
        </div>
      </footer>
    </div>
  )
}
