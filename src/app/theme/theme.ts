import { createTheme } from '@mantine/core'

import { components } from './components'
import { palette } from './palette'

const fontFamily = '"Nunito Variable", system-ui, sans-serif'

export const theme = createTheme({
  colors: palette,
  components,
  defaultRadius: 'lg',
  focusRing: 'auto',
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
  primaryColor: 'neutral',
  primaryShade: { dark: 1, light: 9 },
  radius: { lg: '24px', xl: '999px' }
})
