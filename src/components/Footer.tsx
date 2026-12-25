import { BRAND, SOCIAL_LINKS } from '../data/content';
import { InstagramIcon, PinIcon, TiktokIcon, WhatsAppIcon } from './Icons';

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  tiktok: TiktokIcon,
  whatsapp: WhatsAppIcon,
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src={BRAND.crest} alt="" />
              <div>
                <p className="brand__name">{BRAND.fullName}</p>
                <p className="brand__sub">{BRAND.name} · Mérida, Venezuela</p>
              </div>
            </div>
            <p className="footer-list" style={{ marginTop: 16 }}>
              Sin experiencia, con muchas ganas. Sistema Preventivo Salesiano en Mérida,
              estado Mérida, Venezuela.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Ubicación y horarios</h2>
            <ul className="footer-list">
              <li>
                <PinIcon width={16} height={16} style={{ display: 'inline', verticalAlign: '-3px' }} />{' '}
                <strong>Mérida, estado Mérida, Venezuela</strong>
              </li>
              <li>
                <strong>Escuela de Formación:</strong> Miércoles, 2:00 – 4:00 PM
              </li>
              <li>
                <strong>Banda Show Oficial:</strong> Jueves a sábado, 2:00 – 5:00 PM
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Síguenos</h2>
            <div className="social-links">
              {SOCIAL_LINKS.map((link) => {
                const Icon = SOCIAL_ICONS[link.icon];
                return (
                  <a
                    key={link.name}
                    className="social-link"
                    href={link.href}
                    aria-label={`${link.name} de M.A.B.S. Mérida`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <p className="footer-list" style={{ marginTop: 16 }}>
              Edita las URLs reales en <code>src/data/content.ts</code>.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} María Auxiliadora Banda Show · Mérida, Venezuela</span>
          <span>Fotos, videos y retratos marcados como placeholders · reemplazar por assets oficiales</span>
        </div>
      </div>
    </footer>
  );
}
