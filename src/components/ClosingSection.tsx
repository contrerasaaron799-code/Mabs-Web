import { useBand } from '../context/BandContext';
import { WhatsAppIcon } from './Icons';
import { SectionHead } from './SectionHead';

const CHECKLIST_ITEMS = [
  {
    label: 'Ya elegí mi rol en la Sección 2',
    hint: 'Se marca automáticamente al seleccionar un rol, o puedes marcarla aquí.',
  },
  {
    label: 'Tengo ganas de sonar y brillar',
    hint: 'No hace falta experiencia, solo animarse a empezar.',
  },
  {
    label: 'Me animo a mi primer miércoles',
    hint: 'Escuela de Formación · 2:00 PM – 4:00 PM en Mérida, Venezuela.',
  },
];

export function ClosingSection() {
  const {
    selectedRoleName,
    checklist,
    allChecked,
    whatsappMessage,
    whatsappHref,
    toggleChecklist,
  } = useBand();

  return (
    <section id="unete" className="section section-light" aria-labelledby="unete-title">
      <div className="container">
        <SectionHead
          index="06"
          kicker="Da el primer paso"
          title="Tu lugar ya está guardado"
          id="unete-title"
          intro="Marca las tres casillas y escríbenos por WhatsApp. Tu mensaje ya incluye el rol que elegiste."
        />

        <div className="closing-panel">
          <div>
            <h3 className="closing-title">¿Listo para el primer ensayo?</h3>
            <p className="closing-sub">
              Te esperamos el miércoles en la Escuela de Formación. Si aún no eliges rol,
              te orientamos desde el primer mensaje.
            </p>

            <div className="checklist" role="group" aria-label="Checklist para empezar">
              {CHECKLIST_ITEMS.map((item, index) => {
                const i = index as 0 | 1 | 2;
                return (
                  <label key={item.label} className="checklist__item">
                    <input
                      type="checkbox"
                      checked={checklist[i]}
                      onChange={() => toggleChecklist(i)}
                    />
                    <span className="checklist__text">
                      {item.label}
                      <span className="checklist__hint">{item.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>

            <p className="ready-message" data-complete={allChecked} aria-live="polite">
              {allChecked
                ? '¡Ya estás listo para tu primer miércoles en la Escuela!'
                : 'Completa las 3 casillas para desbloquear tu mensaje de listo.'}
            </p>
          </div>

          <div className="closing-action">
            <span className="closing-action__label">Tu mensaje se adapta a ti</span>
            <div className="closing-role">
              <span>Rol seleccionado:</span>
              <span className="closing-role__chip">{selectedRoleName}</span>
            </div>
            <div className="message-preview">
              <strong>Vista previa de WhatsApp</strong>
              {whatsappMessage}
            </div>
            <a
              className="whatsapp-btn"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir a M.A.B.S. Mérida por WhatsApp con el rol seleccionado"
            >
              <WhatsAppIcon width={22} height={22} />
              Escribirnos por WhatsApp
            </a>
            <p className="closing-sub">
              Reemplaza el número de ejemplo en <code>src/data/content.ts</code> antes de
              publicar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
