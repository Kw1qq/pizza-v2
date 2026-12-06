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
  headings: {
    fontWeight: '700',
    fontFamily,
    sizes: {
      h1: { fontSize: '2rem', lineHeight: '1.25' },
      h2: { fontSize: '2rem', lineHeight: '1.25' },
      h3: { fontSize: '1.25rem', lineHeight: '1.4' }
    }
  },
  autoContrast: true,
  primaryColor: 'orange',
  primaryShade: { dark: 9, light: 6 },
  radius: { lg: '24px', xl: '999px' },
  variantColorResolver
})
