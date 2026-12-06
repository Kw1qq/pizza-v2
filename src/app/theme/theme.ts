import { createTheme } from '@mantine/core'

import { components } from './components'
import { palette } from './palette'
import { variantColorResolver } from './variant-color-resolver'

const fontFamily = '"Nunito Variable", system-ui, sans-serif'

export const theme = createTheme({
  colors: palette,
  components,
  defaultRadius: 'lg',
  focusRing: 'auto',
  cursorType: 'pointer',
  fontFamily,
  fontSizes: {
    sm: 'var(--font-size-caption)',
    md: 'var(--font-size-body-sm)',
    lg: 'var(--font-size-body-md)',
    xl: 'var(--font-size-body-lg)'
  },
  headings: {
    fontWeight: '700',
    fontFamily,
    sizes: {
      h1: {
        fontSize: 'var(--font-size-heading-2xl)',
        fontWeight: '800',
        lineHeight: 'var(--line-height-heading-2xl)'
      },
      h2: {
        fontSize: 'var(--font-size-heading-xl)',
        fontWeight: '800',
        lineHeight: 'var(--line-height-heading-xl)'
      },
      h3: {
        fontSize: 'var(--font-size-heading-lg)',
        lineHeight: 'var(--line-height-heading-lg)'
      },
      h4: {
        fontSize: 'var(--font-size-heading-md)',
        lineHeight: 'var(--line-height-heading-md)'
      },
      h5: {
        fontSize: 'var(--font-size-title-lg)',
        lineHeight: 'var(--line-height-title-lg)'
      },
      h6: {
        fontSize: 'var(--font-size-title-md)',
        lineHeight: 'var(--line-height-title-md)'
      }
    }
  },
  lineHeights: {
    sm: 'var(--line-height-caption)',
    md: 'var(--line-height-body-sm)',
    lg: 'var(--line-height-body-md)',
    xl: 'var(--line-height-body-lg)'
  },
  autoContrast: true,
  primaryColor: 'orange',
  primaryShade: { dark: 9, light: 6 },
  radius: { lg: '24px', xl: '999px' },
  variantColorResolver
})
