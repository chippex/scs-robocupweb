import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate } from 'animejs';
import { motionOK, useMotionOK } from '../motion';
import GalleryItem from './GalleryItem';

export default function Gallery({ items }) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const backdrop = useRef(null);
  const runs = useRef([]);
  const closing = useRef(false);
  const enabled = useMotionOK();
  const photos = items.filter((item) => item.src && !item.video);
  const index = photos.findIndex((item) => item.id === selected);
  const current = photos[index];

  const clearRuns = () => {
    runs.current.forEach((run) => run.pause());
    runs.current = [];
  };
  const imageOffset = () => {
    const thumbnail = trigger.current?.querySelector('img');
    const image = dialog.current?.querySelector('img');
    if (!thumbnail || !image) return null;
    const from = thumbnail.getBoundingClientRect();
    const to = image.getBoundingClientRect();
    if (!from.width || !from.height || !to.width || !to.height) return null;
    return {
      x: from.left + from.width / 2 - to.left - to.width / 2,
      y: from.top + from.height / 2 - to.top - to.height / 2,
      scaleX: from.width / to.width,
      scaleY: from.height / to.height,
    };
  };

  useLayoutEffect(() => {
    const element = dialog.current;
    if (selected === null || element.open) return;
    element.showModal();
    if (!motionOK()) return;
    const image = element.querySelector('img');
    const offset = imageOffset();
    if (backdrop.current) runs.current.push(animate(backdrop.current, { opacity: [0, 1], duration: 300, ease: 'outCubic' }));
    if (image && offset) {
      runs.current.push(animate(image, {
        translateX: [offset.x, 0], translateY: [offset.y, 0],
        scaleX: [offset.scaleX, 1], scaleY: [offset.scaleY, 1],
        opacity: [0.6, 1], duration: 300, ease: 'outCubic',
      }));
    }
  }, [selected]);

  useEffect(() => {
    if (!enabled) {
      clearRuns();
      const image = dialog.current?.querySelector('img');
      if (image) { image.style.transform = ''; image.style.opacity = ''; }
      if (backdrop.current) backdrop.current.style.opacity = '';
      if (closing.current && dialog.current?.open) dialog.current.close();
    }
  }, [enabled]);

  useEffect(() => () => clearRuns(), []);

  const open = (id, element) => {
    trigger.current = element;
    setSelected(id);
  };
  const close = () => {
    clearRuns();
    closing.current = false;
    setSelected(null);
    if (trigger.current?.isConnected) trigger.current.focus();
  };
  const requestClose = () => {
    const element = dialog.current;
    if (!element?.open || closing.current) return;
    clearRuns();
    const image = element.querySelector('img');
    if (image) { image.style.transform = ''; image.style.opacity = ''; }
    const offset = imageOffset();
    if (!motionOK() || !image || !offset) {
      element.close();
      return;
    }
    closing.current = true;
    if (backdrop.current) runs.current.push(animate(backdrop.current, { opacity: [1, 0], duration: 300, ease: 'inCubic' }));
    runs.current.push(animate(image, {
      translateX: [0, offset.x], translateY: [0, offset.y],
      scaleX: [1, offset.scaleX], scaleY: [1, offset.scaleY],
      opacity: [1, 0.6], duration: 300, ease: 'inCubic',
      onComplete: () => element.close(),
    }));
  };
  const move = (offset) => setSelected(photos[(index + offset + photos.length) % photos.length].id);

  return (
    <>
      <div className="gallery">
        {items.map((item) => <GalleryItem key={item.id} item={item} onOpen={open} />)}
      </div>
      {selected !== null && createPortal(<div ref={backdrop} className="gallery-backdrop" aria-hidden="true" />, document.body)}
      <dialog ref={dialog} className="gallery-dialog" aria-label="Project photo" onClose={close}
        onCancel={(event) => { event.preventDefault(); requestClose(); }}>
        {current && (
          <>
            <div className="dialog-top">
              <strong>{current.title}</strong>
              <button type="button" className="btn" onClick={requestClose} autoFocus>Close</button>
            </div>
            <figure>
              <img src={current.src} alt={current.alt} width={current.width} height={current.height} />
              <figcaption>{current.note}</figcaption>
            </figure>
            <div className="dialog-actions">
              <button type="button" className="btn" onClick={() => move(-1)}>Previous photo</button>
              <button type="button" className="btn" onClick={() => move(1)}>Next photo</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
