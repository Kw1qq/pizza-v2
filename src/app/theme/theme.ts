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
    xs: 'var(--font-size-xs)',
    sm: 'var(--font-size-sm)',
    md: 'var(--font-size-md)',
    lg: 'var(--font-size-lg)',
    xl: 'var(--font-size-xl)'
  },
  headings: {
    fontWeight: '700',
    fontFamily,
    sizes: {
      h1: {
        fontSize: 'var(--font-size-heading)',
        lineHeight: 'var(--line-height-heading)'
      },
      h2: {
        fontSize: 'var(--font-size-heading)',
        lineHeight: 'var(--line-height-heading)'
      },
      h3: {
        fontSize: 'var(--font-size-xl)',
        lineHeight: 'var(--line-height-title)'
      }
    }
  },
  autoContrast: true,
  primaryColor: 'orange',
  primaryShade: { dark: 9, light: 6 },
  radius: { lg: '24px', xl: '999px' },
  variantColorResolver
})
