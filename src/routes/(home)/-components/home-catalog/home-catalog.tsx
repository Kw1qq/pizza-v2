import { VisuallyHidden } from '@mantine/core'
import { useState } from 'react'

import type { CatalogItem } from '@/routes/(home)/-types/catalog-item'

import { categoryIds } from '@/routes/-constants/catalog-categories'

import { CatalogCart } from './components/catalog-cart'
import { CatalogSection } from './components/catalog-section'
import { CatalogToolbar } from './components/catalog-toolbar'

import classes from './home-catalog.module.css'

interface HomeCatalogProps {
  items: CatalogItem[]
}

export function HomeCatalog({ items }: HomeCatalogProps) {
  const [cartOpened, setCartOpened] = useState(false)
  const [cart, setCart] = useState<{ item: CatalogItem; quantity: number }[]>([])
  const cartCount = cart.reduce((total, { quantity }) => total + quantity, 0)

  function changeQuantity(item: CatalogItem, difference: number) {
    setCart((lines) => {
      const current = lines.find((line) => line.item.id === item.id)

      if (!current) return [...lines, { item, quantity: difference }]

      return lines
        .map((line) =>
          line === current ? { ...line, quantity: line.quantity + difference } : line
        )
        .filter(({ quantity }) => quantity > 0)
    })
  }

  function addToCart(item: CatalogItem) {
    changeQuantity(item, 1)
  }

  return (
    <main className={classes.root}>
      <VisuallyHidden component='h1'>Доставка пиццы</VisuallyHidden>
      <CatalogToolbar cartCount={cartCount} onOpenCart={() => setCartOpened(true)} />

      {categoryIds.map((category) => (
        <CatalogSection
          key={category}
          category={category}
          items={items.filter((item) => item.category === category)}
          onAdd={addToCart}
        />
      ))}
      <CatalogCart
        lines={cart}
        opened={cartOpened}
        onChange={changeQuantity}
        onClose={() => setCartOpened(false)}
      />
    </main>
  )
}
