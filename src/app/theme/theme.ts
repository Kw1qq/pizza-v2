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
  fontSizes: { md: 'var(--typography-body-sm-size)' },
  headings: {
    fontWeight: '700',
    fontFamily,
    sizes: {
      h1: {
        fontSize: 'var(--typography-heading-2xl-size)',
        fontWeight: '800',
        lineHeight: 'var(--typography-heading-2xl-leading)'
      },
      h2: {
        fontSize: 'var(--typography-heading-xl-size)',
        fontWeight: '800',
        lineHeight: 'var(--typography-heading-xl-leading)'
      },
      h3: {
        fontSize: 'var(--typography-heading-lg-size)',
        lineHeight: 'var(--typography-heading-lg-leading)'
      },
      h4: {
        fontSize: 'var(--typography-heading-md-size)',
        lineHeight: 'var(--typography-heading-md-leading)'
      },
      h5: {
        fontSize: 'var(--typography-title-lg-size)',
        lineHeight: 'var(--typography-title-lg-leading)'
      },
      h6: {
        fontSize: 'var(--typography-title-md-size)',
        lineHeight: 'var(--typography-title-md-leading)'
      }
    }
  },
  lineHeights: { md: 'var(--typography-body-sm-leading)' },
  autoContrast: true,
  primaryColor: 'orange',
  primaryShade: { dark: 9, light: 6 },
  radius: { lg: '24px', xl: '999px' },
  variantColorResolver
})
