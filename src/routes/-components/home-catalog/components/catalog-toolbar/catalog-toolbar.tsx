import { Button } from '@mantine/core'
import { ShoppingBasket } from 'lucide-react'
import { useSyncExternalStore } from 'react'

import { categories, categoryIds } from '../../../../-constants/catalog-categories'

import classes from './catalog-toolbar.module.css'

interface CatalogToolbarProps {
  cartCount: number
  onOpenCart: () => void
}

function subscribeToHashChange(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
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
      <nav aria-label='Категории меню' className={classes.navigation}>
        {categoryIds.map((id) => (
          <Button
            key={id}
            aria-current={id === active ? 'location' : undefined}
            className={classes.category}
            component='a'
            href={`#${id}`}
            variant={id === active ? 'filled' : 'default'}
          >
            {categories[id]}
          </Button>
        ))}
      </nav>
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
