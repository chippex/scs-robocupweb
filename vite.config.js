import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { LAB_ENABLED, SHOW_THEME_SWITCH, THEME_DEFAULT } from './src/content.js'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [
    {
      name: 'theme-bootstrap',
      transformIndexHtml(html) {
        return html
          .replace('__SITE_THEME_DEFAULT__', JSON.stringify(THEME_DEFAULT))
          .replace('__SHOW_THEME_SWITCH__', String(SHOW_THEME_SWITCH))
      },
    },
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
    {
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
    },
    react(),
  ],
}))
