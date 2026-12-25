import { useEffect, useRef, useState } from 'react';
import { BRAND, NAV_LINKS } from '../data/content';
import { CloseIcon, MenuIcon } from './Icons';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#inicio" aria-label="M.A.B.S. Mérida Venezuela, ir al inicio">
          <img className="brand__shield" src={BRAND.crest} alt="" />
          <span className="brand__text">
            <span className="brand__name">{BRAND.name}</span>
            <span className="brand__sub">Mérida, Venezuela · Banda Show</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-gold" href="#unete">
            Únete ahora
          </a>
        </nav>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-mobile"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        id="nav-mobile"
        className="nav-mobile"
        data-open={open}
        aria-label="Navegación móvil"
        hidden={!open}
      >
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-gold" href="#unete" onClick={() => setOpen(false)}>
          Únete ahora
        </a>
      </nav>
    </header>
  );
}
