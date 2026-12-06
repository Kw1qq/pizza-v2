import type { QueryClient } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core'
import { createRootRouteWithContext, HeadContent, Scripts } from '@tanstack/react-router'

import { theme } from '@/app/theme/theme'

import { Header } from './-layout/header'

import mantineStyles from '@mantine/core/styles.css?url'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    links: [{ href: mantineStyles, rel: 'stylesheet' }],
    meta: [
      { charSet: 'utf-8' },
      { content: 'width=device-width, initial-scale=1', name: 'viewport' },
      { title: 'Доставка пиццы' }
    ]
  }),
  shellComponent: RootDocument
})

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang='ru' {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <HeadContent />
      </head>
      <body>
        <MantineProvider theme={theme}>
          <Header />
          {children}
        </MantineProvider>
        <Scripts />
      </body>
    </html>
  )
}
