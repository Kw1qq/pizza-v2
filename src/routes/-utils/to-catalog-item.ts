import type { PizzaProduct } from '@/api/pizzas/types'

import type { CatalogItem } from '../-types/catalog-item'

export function toCatalogItem(product: PizzaProduct): CatalogItem {
  const { _id, category, img, isHit, isNovelty, isVegetarian, name, sizes } = product
  const badge = isHit ? 'хит' : isNovelty ? 'новинка' : isVegetarian ? 'вегетарианская' : undefined
  const apiUrl = import.meta.env.VITE_API_BASE_URL ?? 'https://juniorsbootcamp.ru/api'
  const imagePath = img?.startsWith('/static/') ? img.slice(1) : img

  return {
    badge,
    category,
    featured: category === 'pizza' && /джуни[-\s]/i.test(name),
    id: _id,
    image: imagePath ? new URL(imagePath, `${apiUrl.replace(/\/$/, '')}/`).href : undefined,
    name,
    price: Math.min(...sizes.map(({ price }) => price))
  }
}
