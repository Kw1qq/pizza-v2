import { createTheme } from '@mantine/core'

import { components } from './components'
import { palette } from './palette'

export const theme = createTheme({
  colors: palette,
  components,
  primaryColor: 'tomato',
  primaryShade: { dark: 6, light: 7 }
})
