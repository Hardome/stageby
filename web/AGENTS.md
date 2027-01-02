# Web Guidelines

For visual changes, follow the [visual review guide](../docs/guides/visual-review.md).
Pin the baseline to the app's local `main` once. Read `pnpm visual status` before addressing
feedback and run `pnpm visual after` after each revision. Only the reviewer can accept screenshots.

`web/` contains the React and Vite app. UI code follows the `app`, `pages`, `widgets`, `features`, and `shared` layers under `src/`.

| Read when working on                                                                                | Documentation                                     |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Web features, frontend layer boundaries, routing, forms, state, or client integration               | [Web guidelines](../docs/rules/web-guidelines.md) |
| UI appearance, design-system components, tokens, colors, typography, spacing, or interaction states | [Design system](../docs/rules/design-system.md)   |
