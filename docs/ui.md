# Routes, components, and styles

## Routes and components

- Keep the home route in `src/routes/index.tsx`. Give each other route its own directory with `index.tsx` and an optional `route.tsx` for a layout. Keep route declarations and data-loading wiring in route files.
- Reserve `-components` and `src/shared` for UI components, their CSS modules, and their re-exports. Keep route-local utilities, constants, and types in folders such as `-utils`, `-constants`, and `-types`. TanStack skips directories prefixed with `-` when generating routes.
- Keep each component in its own kebab-case directory with a named PascalCase function in `component-name.tsx`, styles in `component-name.module.css`, and an `index.ts` re-export. Keep route layout styles with the wrapping component.
- Put subcomponents used by one parent in that parent's `components/` directory. The catalog toolbar, sections, product cards, and cart are under `src/routes/-components/home-catalog/components/`.

## Mantine and PostCSS

- Put primitive color scales in `src/app/theme/palette.ts` and semantic color tokens for each scheme in `src/app/theme/variables.css`. Keep Mantine variant color overrides in `variant-color-resolver.ts`.
- Keep Mantine component defaults in `components.ts` and component CSS overrides in `styles-components/*.module.css`. Compose the theme in `theme.ts` and pass it to the root `MantineProvider`.
- For buttons, use the Mantine sizes `sm`, `md`, and `lg` for Small, Regular, and Large. The design variants Primary, Secondary, Outline, and Ghost map to `filled`, `default`, `outline`, and `subtle`.
- `ActionIcon` uses the same sizes and variants. Its CSS lives in `src/app/theme/styles-components/action-icon.module.css`. Use the default `md` radius for rounded corners and `radius='xl'` for a circle.
- Use typography variants on `Title` and `Text` from `styles-components/typography.module.css`. Choose a heading order for the document outline and use `variant` to select the visual style when it differs from the default for that order. Use `display-pixel` and `heading-xl-pixel` for the Pixelify Sans styles.
- In `src/routes/__root.tsx`, load Mantine's CSS before `variables.css` and use `ColorSchemeScript` for the initial color scheme. The footer provides light, dark, and system modes. The favicon uses `src/assets/brand.png`.
- `postcss.config.mjs` enables Mantine's `autoRem` for pixel values in CSS declarations. Use `em()` or the `$mantine-breakpoint-*` variables for media queries. Use `rem()` explicitly for values inside expressions such as `calc()` and `clamp()` when they should scale.
