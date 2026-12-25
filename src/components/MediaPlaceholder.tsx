import { useState } from 'react';

export type MediaKind = 'video' | 'photo' | 'uniform' | 'portrait' | 'reel' | 'gala';

interface MediaPlaceholderProps {
  kind: MediaKind;
  src: string;
  alt: string;
  label?: string;
  videoSrc?: string;
  className?: string;
  eager?: boolean;
}

const KIND_LABEL: Record<MediaKind, string> = {
  video: 'Video · placeholder',
  photo: 'Foto · placeholder',
  uniform: 'Uniforme · referencia',
  portrait: 'Retrato · placeholder',
  reel: 'Reel · placeholder',
  gala: 'Gala · placeholder',
};

const IMAGE_EXTS = ['.jpeg', '.jpg', '.png', '.webp', '.avif', '.gif', '.svg'];

function alternateSources(src: string): string[] {
  const dot = src.lastIndexOf('.');
  const stem = dot > -1 ? src.slice(0, dot) : src;
  return IMAGE_EXTS.map((ext) => `${stem}${ext}`).filter((candidate) => candidate !== src);
}

export function MediaPlaceholder({
  kind,
  src,
  alt,
  label,
  videoSrc,
  className = '',
  eager = false,
}: MediaPlaceholderProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [attempt, setAttempt] = useState({ base: src, index: 0 });
  const [reduceMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const alternatives = alternateSources(src);
  const index = attempt.base === src ? attempt.index : 0;
  const currentSrc = index === 0 ? src : alternatives[index - 1];
  const imgFailed = index > alternatives.length;

  const showVideo = Boolean(videoSrc) && !videoFailed;
  const showFallback = !showVideo && imgFailed;

  return (
    <div className={`media ${className}`.trim()}>
      {label && <span className="media-tag">{label}</span>}
      {showVideo ? (
        <video
          src={videoSrc}
          poster={src}
          aria-label={alt}
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          controls
          preload="metadata"
          onError={() => setVideoFailed(true)}
        />
      ) : showFallback ? (
        <div className="media__fallback" role="img" aria-label={alt}>
          <span>{KIND_LABEL[kind]}</span>
          <strong>{alt}</strong>
        </div>
      ) : (
        <img
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setAttempt({ base: src, index: index + 1 })}
        />
      )}
    </div>
  );
}
