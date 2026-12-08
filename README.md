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

## Dark theme

The floating sun and moon buttons switch between Original and Dark without navigating or resetting page state. The header is visible at the top of the page and hides while scrolled. The rules above describe the Original theme; Dark uses navy glass surfaces, restrained cyan, blue, teal, violet and amber accents, and scoped treatments in `src/theme/variant.css`. Its emerald aurora and starfield pause in hidden tabs and follow the site's animation setting. Selected panels respond to fine-pointer movement; reduced-motion and transparency preferences disable motion or use solid surfaces.

Dark is enabled by default. To build Original without the switcher or theme assets, set `VITE_VARIANT1_ENABLED=false` when running the build (for example, in PowerShell: `$env:VITE_VARIANT1_ENABLED='false'; npm.cmd run build`). The separate development glass lab remains available at `#/lab`.

The footer animation setting is saved in the browser. The site also respects the device's reduced-motion preference, even when the footer setting is On.