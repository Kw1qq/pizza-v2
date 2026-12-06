import { Text, Title } from '@mantine/core'

import type { PizzaCategory } from '@/api/pizzas/types'
import type { CatalogItem } from '@/routes/-types/catalog-item'

import promotion from '@/assets/promotion.png'
import { categories } from '@/routes/-constants/catalog-categories'

import { ProductCard } from '../product-card'

import classes from './catalog-section.module.css'

interface CatalogSectionProps {
  category: PizzaCategory
  items: CatalogItem[]
  onAdd: (item: CatalogItem) => void
}

export function CatalogSection({ category, items, onAdd }: CatalogSectionProps) {
  const hasPromotion = category === 'pizza'
  const headingId = `${category}-heading`

  return (
    <section aria-labelledby={headingId} className={classes.section} id={category}>
      <Title className={classes.heading} id={headingId} order={2} variant='title-lg'>
        {categories[category]}
      </Title>
      <div className={classes.content} data-promotion={hasPromotion || undefined}>
        {items.length ? (
          <div className={classes.grid}>
            {items.map((item) => (
              <ProductCard key={item.id} item={item} onAdd={onAdd} />
            ))}
          </div>
        ) : (
          <Text>В этой категории пока нет позиций.</Text>
        )}
        {hasPromotion && (
          <aside className={classes.promotion}>
            <img
              alt='Кушай нашу пиццу из любой точки мира'
              height={365}
              src={promotion}
              width={272}
            />
          </aside>
        )}
      </div>
    </section>
  )
}
