import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const definitions = {
  checkpoint: 'A tile where the robot is put back after a lack of progress; the start tile is also a checkpoint.',
  'lack of progress': 'When the robot loses the black line and does not regain it by the next tile, reaches a line that is not in the intended sequence, or the captain declares it.',
  calibration: 'Calibration before a run is allowed.',
  autonomous: 'The robot must run fully autonomously; teams cannot give it information about the field in advance.',
  intersection: 'A place where lines cross. Green markers beside the line tell the robot which way to go.',
};

export default function Term({ term, children }) {
  const definitionId = `term-definition-${useId()}`;
  const buttonRef = useRef(null);
  const tooltipRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const button = buttonRef.current;
      const tooltip = tooltipRef.current;
      if (!button || !tooltip) return;
      const rect = button.getBoundingClientRect();
      const width = tooltip.offsetWidth;
      const height = tooltip.offsetHeight;
      const left = Math.min(window.innerWidth - width - 8, Math.max(8, rect.left + rect.width / 2 - width / 2));
      const below = rect.bottom + 8;
      const desiredTop = below + height <= window.innerHeight - 8
        ? below
        : rect.top - height - 8;
      const top = Math.max(8, Math.min(window.innerHeight - height - 8, desiredTop));
      setPosition({ top, left });
    };

    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!buttonRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="term-button"
        aria-expanded={open}
        aria-describedby={open ? definitionId : undefined}
        onClick={() => setOpen(true)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => {
          if (document.activeElement !== buttonRef.current) setOpen(false);
        }}
        onFocus={() => setOpen(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        {children}
      </button>
      {open && createPortal(
        <span
          ref={tooltipRef}
          id={definitionId}
          role="tooltip"
          className="term-tooltip"
          style={{ top: `${position.top}px`, left: `${position.left}px` }}
        >
          {definitions[term]}
        </span>,
        document.body,
      )}
    </>
  );
}
