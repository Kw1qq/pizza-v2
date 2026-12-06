import { Button } from '@mantine/core'

import buttonClasses from './styles-components/button.module.css'

export const components = {
  Button: Button.extend({
    classNames: buttonClasses,
    defaultProps: { radius: 'md' }
  })
}
