import { ActionIcon, Button } from '@mantine/core'

import buttonClasses from './styles-components/button.module.css'

export const components = {
  ActionIcon: ActionIcon.extend({ defaultProps: { radius: 'xl', variant: 'default' } }),
  Button: Button.extend({
    classNames: buttonClasses,
    defaultProps: { radius: 'xl' }
  })
}
