# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# scs-robocupweb

## Design rules

- Tan is the page canvas, deep tan is decorative, and paper or ivory is used for cards. Ink is the primary text colour and ink-muted the secondary tone. Navy is the accent; navy-line, navy-tint and navy-tint-strong are used for borders, subtle fills and selected states. Green is reserved for green markers.
- Use only the small (8px) and medium (14px) radius tokens for boxes; circles may use 50%.
- Cards use paper, a navy-line hairline border, the medium radius and 24px padding.
- Primary buttons are navy with ivory text; secondary buttons use a navy outline and ink text. Both use the small radius and a consistent 44px minimum height.
- Page titles share one scale, section labels use the mono uppercase style, and card titles use one heading style.
- Space sections by 64px and card groups by 24px, using 8, 16, 24, 40 and 64px for the general spacing rhythm. Keep paragraphs to approximately 36rem.
- Do not add shadows or gradients.

## Themes

Original and Dark are the two site themes. The footer switch saves the chosen theme in browser storage and applies it before the site renders; Original is the default. Set `THEME_DEFAULT` in `src/content.js` to `original` or `variant-1` to choose the default. Set `SHOW_THEME_SWITCH` to `false` to hide the switch and always use that default. Glass was removed. The header is visible at the top of the page and hides while scrolled.

Motion follows the device's reduced-motion preference, including changes while the page is open. Reduced-transparency and high-contrast preferences, forced colours and unsupported backdrop filters use solid surfaces. The Home page's languages and tools strip retains its own pause button; it also pauses when hovered, focused, off-screen or in a hidden tab, and becomes a static list under reduced motion.