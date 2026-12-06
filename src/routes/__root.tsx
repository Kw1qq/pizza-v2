import type { QueryClient } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import nunitoCyrillic from '@fontsource-variable/nunito/files/nunito-cyrillic-wght-normal.woff2?url'
import nunitoLatin from '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2?url'
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core'
import { createRootRouteWithContext, HeadContent, Scripts } from '@tanstack/react-router'

import { theme } from '@/app/theme/theme'
import brandImage from '@/assets/brand.png?no-inline'

import { Footer } from './-layout/footer'
import { Header } from './-layout/header'

import nunitoStyles from '@/app/theme/fonts.css?url'
import themeVariables from '@/app/theme/variables.css?url'
import mantineStyles from '@mantine/core/styles.css?url'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    links: [
      { href: brandImage, rel: 'icon', type: 'image/png' },
      {
        as: 'font',
        crossOrigin: 'anonymous',
        href: nunitoCyrillic,
        rel: 'preload',
        type: 'font/woff2'
      },
      {
        as: 'font',
        crossOrigin: 'anonymous',
        href: nunitoLatin,
        rel: 'preload',
        type: 'font/woff2'
      },
      { href: mantineStyles, rel: 'stylesheet' },
      { href: nunitoStyles, rel: 'stylesheet' },
      { href: themeVariables, rel: 'stylesheet' }
    ],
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
          <Footer />
        </MantineProvider>
        <Scripts />
      </body>
    </html>
  )
}
