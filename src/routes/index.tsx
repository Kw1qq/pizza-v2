import { Container, Title } from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <Container component='main' py='xl' size='md'>
      <Title order={1}>Доставка пиццы</Title>
    </Container>
  )
}
