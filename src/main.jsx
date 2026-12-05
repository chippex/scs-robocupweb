import { StrictMode } from 'react'
import { useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig } from 'motion/react'
import './index.css'
import App from './App.jsx'
import { MotionPresenceContext, MotionReadyContext, useSiteAnimations } from './motion'

function MotionRoot() {
  const [enabled] = useSiteAnimations()
  const [ready, setReady] = useState(false)
  const [presence, setPresence] = useState(null)
  const loadFeatures = useCallback(() => import('./motionFeatures').then((module) => {
    setPresence(() => module.AnimatePresence)
    setReady(true)
    return module.default
  }).catch((error) => {
    console.error('Optional Motion features could not be loaded.', error)
    return {}
  }), [])
  return (
    <MotionConfig reducedMotion={enabled ? 'user' : 'always'}>
      <LazyMotion strict features={loadFeatures}>
        <MotionReadyContext.Provider value={ready}>
          <MotionPresenceContext.Provider value={presence}>
            <App />
          </MotionPresenceContext.Provider>
        </MotionReadyContext.Provider>
      </LazyMotion>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionRoot />
  </StrictMode>,
)

console.log('skibidi bob the build 🤖 hi from Spare Change Studios');
