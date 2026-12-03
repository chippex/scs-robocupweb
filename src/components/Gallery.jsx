import { useEffect, useRef, useState } from 'react';
import GalleryItem from './GalleryItem';

export default function Gallery({ items }) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const photos = items.filter((item) => item.src && !item.video);
  const index = photos.findIndex((item) => item.id === selected);
  const current = photos[index];

  useEffect(() => {
    const element = dialog.current;
    if (selected !== null && !element.open) element.showModal();
  }, [selected]);

  const open = (id, element) => {
    trigger.current = element;
    setSelected(id);
  };
  const close = () => {
    setSelected(null);
    if (trigger.current?.isConnected) trigger.current.focus();
  };
  const move = (offset) => setSelected(photos[(index + offset + photos.length) % photos.length].id);

  return (
    <>
      <div className="gallery">
        {items.map((item) => <GalleryItem key={item.id} item={item} onOpen={open} />)}
      </div>
      <dialog ref={dialog} className="gallery-dialog" aria-label="Project photo" onClose={close}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            dialog.current.close();
          }
        }}>
        {current && (
          <>
            <div className="dialog-top">
              <strong>{current.title}</strong>
              <button type="button" className="btn" onClick={() => dialog.current.close()} autoFocus>Close</button>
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
