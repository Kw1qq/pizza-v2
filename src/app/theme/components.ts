import { ActionIcon, Button, Chip, Text, Title } from '@mantine/core'

import actionIconClasses from './styles-components/action-icon.module.css'
import buttonClasses from './styles-components/button.module.css'
import chipClasses from './styles-components/chip.module.css'
import typographyClasses from './styles-components/typography.module.css'

export const components = {
  ActionIcon: ActionIcon.extend({
    classNames: actionIconClasses,
    defaultProps: { radius: 'md', size: 'md', variant: 'default' }
  }),
  Button: Button.extend({
    classNames: buttonClasses,
    defaultProps: { radius: 'xl', size: 'md' }
  }),
  Chip: Chip.extend({ classNames: chipClasses }),
  Text: Text.extend({ classNames: { root: typographyClasses.root } }),
  Title: Title.extend({
    classNames: { root: `${typographyClasses.root} ${typographyClasses.heading}` }
  })
}
