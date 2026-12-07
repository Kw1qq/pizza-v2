import { ActionIcon, Button, Chip, SegmentedControl } from '@mantine/core'

import actionIconClasses from './styles-components/action-icon.module.css'
import buttonClasses from './styles-components/button.module.css'
import chipClasses from './styles-components/chip.module.css'
import segmentedControlClasses from './styles-components/segmented-control.module.css'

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
  SegmentedControl: SegmentedControl.extend({
    classNames: segmentedControlClasses,
    defaultProps: { radius: 'xl', withItemsBorders: false },
    vars: (_, { variant }) =>
      variant === 'theme-switcher'
        ? { root: { '--sc-color': 'var(--color-accent-quaternary)', '--sc-shadow': 'none' } }
        : { root: {} }
  })
}
