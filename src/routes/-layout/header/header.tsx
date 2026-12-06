import { Container } from '@mantine/core'
import { Link } from '@tanstack/react-router'
import { Pizza } from 'lucide-react'

import classes from './header.module.css'

export const Header = () => {
  return (
    <header className={classes.root}>
      <Container size='md'>
        <Link aria-label='Пицца — на главную' className={classes.brand} to='/'>
          <Pizza aria-hidden='true' size={22} />
          Пицца
        </Link>
      </Container>
    </header>
  )
}
