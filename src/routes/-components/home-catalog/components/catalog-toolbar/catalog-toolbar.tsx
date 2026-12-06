import { Button, Chip } from '@mantine/core'
import { ShoppingBasket } from 'lucide-react'
import { useSyncExternalStore } from 'react'

import { categories, categoryIds } from '@/routes/-constants/catalog-categories'

import classes from './catalog-toolbar.module.css'

interface CatalogToolbarProps {
  cartCount: number
  onOpenCart: () => void
}

function subscribeToHashChange(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

function navigateToCategory(category: string) {
  const hash = `#${category}`

  if (window.location.hash === hash) {
    document.getElementById(category)?.scrollIntoView()
    return
  }

  window.location.hash = hash
}

export function CatalogToolbar({ cartCount, onOpenCart }: CatalogToolbarProps) {
  const hash = useSyncExternalStore(
    subscribeToHashChange,
    () => window.location.hash,
    () => ''
  )
  const active = categoryIds.find((id) => hash === `#${id}`) ?? 'pizza'

  return (
    <div className={classes.toolbar}>
      <fieldset aria-label='Категории меню' className={classes.navigation}>
        <Chip.Group value={active} onChange={navigateToCategory}>
          {categoryIds.map((id) => (
            <Chip
              key={id}
              classNames={{ label: classes.category }}
              icon={false}
              name='catalog-category'
              radius='xl'
              value={id}
              variant='filled'
              onClick={() => {
                if (id === active) navigateToCategory(id)
              }}
            >
              {categories[id]}
            </Chip>
          ))}
        </Chip.Group>
      </fieldset>
      <Button
        className={classes.cart}
        leftSection={<ShoppingBasket aria-hidden='true' size={16} />}
        variant='brand'
        onClick={onOpenCart}
      >
        Корзина{cartCount > 0 && ` · ${cartCount}`}
      </Button>
    </div>
  )
}
