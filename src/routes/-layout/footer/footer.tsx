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
        <div>
          <Brand />
          <div>Пиццерия</div>
        </div>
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
        <div className={classes.heading}>Доставка пиццы по всему миру</div>
      </div>
      <div className={classes.bottom}>
        <span>Политика конфиденциальности</span>
        <span>Пользовательское соглашение</span>
        <SegmentedControl
          classNames={{
            indicator: classes.indicator,
            label: classes.schemeLabel,
            root: classes.scheme
          }}
          data={[
            {
              label: (
                <>
                  <Sun aria-hidden='true' size={18} />
                  <VisuallyHidden>Светлая</VisuallyHidden>
                </>
              ),
              value: 'light'
            },
            {
              label: (
                <>
                  <Monitor aria-hidden='true' size={18} />
                  <VisuallyHidden>Системная</VisuallyHidden>
                </>
              ),
              value: 'auto'
            },
            {
              label: (
                <>
                  <MoonStar aria-hidden='true' size={18} />
                  <VisuallyHidden>Тёмная</VisuallyHidden>
                </>
              ),
              value: 'dark'
            }
          ]}
          aria-label='Цветовая тема'
          radius='xl'
          value={mounted ? colorScheme : 'light'}
          onChange={setColorScheme}
        />
      </div>
    </footer>
  )
}
