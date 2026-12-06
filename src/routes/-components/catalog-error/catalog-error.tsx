import { Text, Title } from '@mantine/core'

import classes from './catalog-error.module.css'

export function CatalogError() {
  return (
    <main className={classes.root}>
      <Title order={1} variant='title-lg'>
        Доставка пиццы
      </Title>
      <Text role='status'>Не удалось загрузить меню. Попробуйте обновить страницу.</Text>
    </main>
  )
}
