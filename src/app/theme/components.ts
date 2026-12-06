import type { CSSProperties } from 'react'

import { ActionIcon, Button, Chip, Text, Title } from '@mantine/core'

import actionIconClasses from './styles-components/action-icon.module.css'
import buttonClasses from './styles-components/button.module.css'
import chipClasses from './styles-components/chip.module.css'

const typographyVariants = new Map<string, CSSProperties>([
  ['display', { fontWeight: 700 }],
  ['heading-2xl', { fontWeight: 800 }],
  ['heading-xl', { fontWeight: 800 }],
  ['heading-lg', { fontWeight: 700 }],
  ['heading-md', { fontWeight: 700, letterSpacing: '-0.03em' }],
  ['title-lg', { fontWeight: 700 }],
  ['title-md', { fontWeight: 700, letterSpacing: '0.005em' }],
  ['body-lg', { fontWeight: 500, letterSpacing: '0.005em' }],
  ['body-md', { fontWeight: 500, letterSpacing: '0.005em' }],
  ['body-sm', { fontWeight: 500, letterSpacing: '0.005em' }],
  ['caption', { fontWeight: 500, letterSpacing: '0.005em' }],
  ['link', { fontWeight: 500, letterSpacing: '0.005em', textDecoration: 'underline' }]
])

function getTypographyStyles(variant?: string): CSSProperties | undefined {
  if (!variant) return

  const styles = typographyVariants.get(variant)
  if (!styles) return

  const token = variant === 'link' ? 'body-sm' : variant

  return {
    fontSize: `var(--typography-${token}-size)`,
    letterSpacing: 0,
    lineHeight: `var(--typography-${token}-leading)`,
    ...styles
  }
}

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
  Text: Text.extend({
    styles: (_, { variant }) => ({ root: getTypographyStyles(variant) })
  }),
  Title: Title.extend({
    styles: (_, { order = 1, size, variant }) => {
      const styles = getTypographyStyles(variant)
      if (styles) return { root: styles }

      const heading = size ?? `h${order}`
      if (heading === 'h4') return { root: { letterSpacing: '-0.03em' } }
      if (heading === 'h6') return { root: { letterSpacing: '0.005em' } }

      return { root: { letterSpacing: 0 } }
    }
  })
}
