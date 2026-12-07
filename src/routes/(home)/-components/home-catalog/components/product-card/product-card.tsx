import { Badge, Button, Title } from '@mantine/core'
import { Pizza, Plus } from 'lucide-react'

import type { CatalogItem } from '@/routes/(home)/-types/catalog-item'

import { formatPrice } from '@/utils/format-price'

import classes from './product-card.module.css'

interface ProductCardProps {
  item: CatalogItem
  onAdd: (item: CatalogItem) => void
}

export function ProductCard({ item, onAdd }: ProductCardProps) {
  return (
    <article className={classes.root} data-featured={item.featured || undefined}>
      <div className={classes.media}>
        <Pizza aria-hidden='true' className={classes.placeholder} size={44} />
        {item.image && (
          <img
            alt=''
            className={classes.image}
            decoding='async'
            loading={item.category === 'pizza' ? 'eager' : 'lazy'}
            src={item.image}
            onError={(event) => {
              event.currentTarget.hidden = true
            }}
          />
        )}
        {item.badge && <Badge className={classes.badge}>{item.badge}</Badge>}
      </div>
      <Title className={classes.name} lh={1.4} order={3} size={20}>
        {item.name}
      </Title>
      <Button
        fullWidth
        aria-label={`Добавить «${item.name}» за ${formatPrice(item.price)}`}
        className={classes.add}
        justify='space-between'
        rightSection={<Plus aria-hidden='true' size={16} />}
        variant='default'
        onClick={() => onAdd(item)}
      >
        от {formatPrice(item.price)}
      </Button>
    </article>
  )
}
