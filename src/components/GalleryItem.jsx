import { useRef, useState } from 'react';
import { animate } from 'animejs';
import { EASE } from '../motion';

export default function GalleryItem({ item }) {
  const art = useRef(null);
  const caption = useRef(null);
  const [open, setOpen] = useState(false);

  const raise = () => {
    if (art.current) animate(art.current, { scale: 1.05, duration: 800, ease: EASE.expo });
    if (caption.current) animate(caption.current, { translateY: -6, duration: 500, ease: EASE.expo });
  };
  const lower = () => {
    if (art.current) animate(art.current, { scale: 1, duration: 700, ease: EASE.soft });
    if (caption.current) animate(caption.current, { translateY: 0, duration: 600, ease: EASE.soft });
  };

  if (item.video) {
    return (
      <figure className="gallery-item gallery-video">
        <div className="gallery-frame">
          <video
            src={item.video}
            poster={item.poster}
            controls
            preload="metadata"
            playsInline
            aria-label="Track testing video of Bob the Build"
          />
        </div>
        <figcaption>
          <span className="gallery-caption">
            <span className="mono">{item.tag}</span>
            <strong>{item.title}</strong>
          </span>
          <span className="gallery-note">{item.note}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={`gallery-item ${item.span}`}>
      <button
        type="button"
        className="gallery-open"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        onPointerEnter={raise}
        onPointerLeave={lower}
        onFocus={raise}
        onBlur={lower}
      >
        <span className="gallery-frame" data-reveal="wipe" data-from={item.from}>
          <span className="wipe-inner">
            {item.src ? (
              <img
                ref={art}
                className="gallery-image"
                src={item.src}
                alt={item.alt || ''}
                loading="lazy"
                decoding="async"
                width={item.width}
                height={item.height}
                style={{ objectFit: item.fit || 'cover', objectPosition: item.position }}
              />
            ) : (
              <span className="gallery-art" ref={art} aria-hidden="true">
                <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                  <path d="M0 300L400 0M0 0L400 300" />
                  <path d="M60 60H340V240H60Z" />
                </svg>
              </span>
            )}
          </span>
          <span className="gallery-tag mono">{item.src ? item.tag : `${item.tag} · Photo not added yet`}</span>
        </span>
        <span className="gallery-caption" ref={caption}>
          <span className="mono">{item.tag}</span>
          <strong>{item.title}</strong>
        </span>
      </button>
      {open && <figcaption className="gallery-note">{item.note}</figcaption>}
    </figure>
  );
}
