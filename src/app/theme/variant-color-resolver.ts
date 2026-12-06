import type { VariantColorsResolver } from '@mantine/core'

import { defaultVariantColorsResolver, parseThemeColor } from '@mantine/core'

export const variantColorResolver: VariantColorsResolver = (input) => {
  const defaultResolvedColors = defaultVariantColorsResolver(input)
  const parsedColor = parseThemeColor({
    color: input.color || input.theme.primaryColor,
    theme: input.theme
  })

  if (parsedColor.isThemeColor && parsedColor.color === 'orange' && input.variant === 'light') {
    return {
      ...defaultResolvedColors,
      background: 'var(--mantine-color-orange-0)',
      hover: 'var(--mantine-color-orange-2)',
      color: 'var(--mantine-color-orange-6)'
    }
  }

  return defaultResolvedColors
}
