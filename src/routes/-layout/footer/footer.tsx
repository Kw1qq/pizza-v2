import { SegmentedControl, useMantineColorScheme, VisuallyHidden } from '@mantine/core'
import { useMounted } from '@mantine/hooks'
import { Monitor, MoonStar, Sun } from 'lucide-react'

import { categories, categoryIds } from '@/routes/-constants/catalog-categories'

import { Brand } from '../brand'

import classes from './footer.module.css'

export function Footer() {
  const { colorScheme, setColorScheme } = useMantineColorScheme()
  const mounted = useMounted()

  return (
    <footer className={classes.root}>
      <div className={classes.columns}>
        <div className={classes.brand}>
          <Brand />
          <div>Пиццерия</div>
        </div>
        <div className={classes.delivery}>Доставка пиццы по всему миру</div>
        <nav aria-label='Меню в подвале' className={classes.column}>
          <div className={classes.heading}>Меню</div>
          {categoryIds.map((id) => (
            <a key={id} href={`/#${id}`}>
              {categories[id]}
            </a>
          ))}
        </nav>
        <div className={classes.column}>
          <div className={classes.heading}>Связаться с нами</div>
          <span>Поддержка клиентов</span>
          <span>Написать нам на почту</span>
          <span>Обратная связь</span>
          <span>Контакты</span>
        </div>
      </div>
      <div className={classes.bottom}>
        <span>Политика конфиденциальности</span>
        <span>Пользовательское соглашение</span>
        <SegmentedControl
          data={[
            {
              label: (
                <>
                  <Sun aria-hidden='true' size={20} strokeWidth={1.5} />
                  <VisuallyHidden>Светлая</VisuallyHidden>
                </>
              ),
              value: 'light'
            },
            {
              label: (
                <>
                  <Monitor aria-hidden='true' size={20} strokeWidth={1.5} />
                  <VisuallyHidden>Системная</VisuallyHidden>
                </>
              ),
              value: 'auto'
            },
            {
              label: (
                <>
                  <MoonStar aria-hidden='true' size={20} strokeWidth={1.5} />
                  <VisuallyHidden>Тёмная</VisuallyHidden>
                </>
              ),
              value: 'dark'
            }
          ]}
          aria-label='Цветовая тема'
          classNames={{ label: classes.schemeLabel, root: classes.scheme }}
          color='var(--color-accent-quaternary)'
          radius='xl'
          value={mounted ? colorScheme : 'light'}
          withItemsBorders={false}
          onChange={setColorScheme}
        />
      </div>
    </footer>
  )
}
