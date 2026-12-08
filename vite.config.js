import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { LAB_ENABLED } from './src/content.js'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [
    ...(command === 'serve' || LAB_ENABLED ? [{
      name: 'isolated-glass-lab',
      enforce: 'pre',
      transform(code, id) {
        if (!id.replace(/\\/g, '/').endsWith('/src/main.jsx')) return null
        if (!code.includes('<MotionRoot />')) throw new Error('Glass lab entry point not found')
        return {
          code: `import LabGate from './lab/LabGate.jsx'\n${code.replace('<MotionRoot />', '<LabGate><MotionRoot /></LabGate>')}`,
          map: null,
        }
      },
    }] : []),
    ...(process.env.VITE_VARIANT1_ENABLED === 'false' ? [] : [{
      name: 'variant-one-theme',
      enforce: 'pre',
      transform(code, id) {
        if (!id.replace(/\\/g, '/').endsWith('/src/main.jsx')) return null
        if (!code.includes('<MotionRoot />')) throw new Error('Variant 1 entry point not found')
        return {
          code: `import VariantTheme from './theme/VariantTheme.jsx'\n${code.replace('<MotionRoot />', '<VariantTheme><MotionRoot /></VariantTheme>')}`,
          map: null,
        }
      },
    }]),
    react(),
  ],
}))
