import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { STORIES, type Story } from '../data/content';
import { CloseIcon, PlayIcon } from './Icons';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionHead } from './SectionHead';

interface StoryModalProps {
  story: Story;
  onClose: () => void;
}

function StoryModal({ story, onClose }: StoryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="story-modal-title"
      >
        <MediaPlaceholder
          className="modal__media"
          kind="reel"
          src={story.image}
          alt={story.alt}
          label="Vista previa · reel"
        />
        <div className="modal__body">
          <span className={`story-tag`} data-kind={story.kind}>
            {story.tag}
          </span>
          <h3 id="story-modal-title" className="modal__title">
            {story.title}
          </h3>
          <p className="modal__text">{story.caption}</p>
          <p className="modal__text">
            Vista previa tipada. Al reemplazar los assets por los videos reales, este
            visor mostrará el contenido de la historia.
          </p>
          <a className="btn btn-gold" href="#unete" onClick={onClose}>
            Quiero vivirlo con ustedes
          </a>
        </div>
        <button
          ref={closeRef}
          className="icon-btn modal__close"
          type="button"
          aria-label="Cerrar vista previa"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );
}

export function SocialProofSection() {
  const [seen, setSeen] = useState<string[]>([]);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openStory = (story: Story, event: MouseEvent<HTMLButtonElement>) => {
    lastTriggerRef.current = event.currentTarget;
    setSeen((current) => (current.includes(story.id) ? current : [...current, story.id]));
    setActiveStory(story);
  };

  const closeStory = () => {
    setActiveStory(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section id="comunidad" className="section section-dark" aria-labelledby="comunidad-title">
      <div className="container">
        <div className="stories-header">
          <SectionHead
            index="05"
            kicker="El Efecto Manada"
            title="Prueba Social Real"
            id="comunidad-title"
            intro="Miércoles de formación, jueves de gala y desfiles que se recuerdan. Toca una historia para abrir la vista previa."
          />
          <div className="stories-status">
            <span>{seen.length} de {STORIES.length} vistas</span>
            <button type="button" onClick={() => setSeen([])}>
              Reiniciar bordes
            </button>
          </div>
        </div>

        <div className="stories-rail" aria-label="Historias y reels de la banda">
          {STORIES.map((story) => {
            const isSeen = seen.includes(story.id);
            return (
              <button
                key={story.id}
                className="story-card"
                type="button"
                data-seen={isSeen}
                aria-label={`Abrir historia: ${story.title}, ${story.tag}`}
                onClick={(event) => openStory(story, event)}
              >
                <div className="story-card__media">
                  <MediaPlaceholder kind="reel" src={story.image} alt={story.alt} />
                </div>
                {isSeen && <span className="story-card__seen">Vista</span>}
                <div className="story-card__meta">
                  <span className="story-tag" data-kind={story.kind}>
                    {story.tag}
                  </span>
                  <span className="story-card__caption">{story.title}</span>
                </div>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    color: 'var(--brand-gold)',
                  }}
                >
                  <PlayIcon width={16} height={16} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeStory && <StoryModal story={activeStory} onClose={closeStory} />}
    </section>
  );
}
