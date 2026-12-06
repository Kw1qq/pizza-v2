import { Link } from '@tanstack/react-router'

import brandImage from '@/assets/brand.png?no-inline'

import classes from './brand.module.css'

export function Brand() {
  return (
    <Link aria-label='Pizza, главная страница' className={classes.root} to='/'>
      <img alt='' height={22} src={brandImage} width={21} />
      PIZZA
    </Link>
  )
}
