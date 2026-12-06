import { Container, Group, Title } from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'
import { Pizza } from 'lucide-react'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <Container component='main' py='xl' size='md'>
      <Group>
        <Pizza aria-hidden='true' />
        <Title order={1}>Доставка пиццы</Title>
      </Group>
    </Container>
  )
}
