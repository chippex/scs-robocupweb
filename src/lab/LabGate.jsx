import { lazy, Suspense, useEffect, useState } from 'react';

const LabPage = lazy(() => import('./LabPage.jsx'));
const isLab = () => window.location.hash.replace(/^#\/?/, '').split('?')[0] === 'lab';

export default function LabGate({ children }) {
  const [lab, setLab] = useState(isLab);

  useEffect(() => {
    const update = () => setLab(isLab());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  return lab ? <Suspense fallback={null}><LabPage /></Suspense> : children;
}
