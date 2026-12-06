import { ActionIcon, Button, Chip } from '@mantine/core'

import buttonClasses from './styles-components/button.module.css'
import chipClasses from './styles-components/chip.module.css'

export const components = {
  ActionIcon: ActionIcon.extend({ defaultProps: { radius: 'xl', variant: 'default' } }),
  Button: Button.extend({
    classNames: buttonClasses,
    defaultProps: { radius: 'xl' }
  }),
  Chip: Chip.extend({ classNames: chipClasses })
}
