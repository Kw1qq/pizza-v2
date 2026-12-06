import { ActionIcon, Drawer, Group, Stack, Text } from '@mantine/core'
import { Minus, Plus } from 'lucide-react'

import type { CatalogItem } from '@/routes/-types/catalog-item'

import { formatPrice } from '@/utils/format-price'

import classes from './catalog-cart.module.css'

interface CartLine {
  item: CatalogItem
  quantity: number
}

interface CatalogCartProps {
  lines: CartLine[]
  opened: boolean
  onChange: (item: CatalogItem, difference: number) => void
  onClose: () => void
}

export function CatalogCart({ lines, onChange, onClose, opened }: CatalogCartProps) {
  const total = lines.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0)

  return (
    <Drawer
      classNames={{ content: classes.drawer }}
      opened={opened}
      position='right'
      title='Корзина'
      onClose={onClose}
    >
      {lines.length ? (
        <Stack>
          {lines.map(({ item, quantity }) => (
            <div key={item.id} className={classes.line}>
              <div>
                <Text fw={700}>{item.name}</Text>
                <Text variant='caption'>{formatPrice(item.price * quantity)}</Text>
              </div>
              <Group gap='xs' wrap='nowrap'>
                <ActionIcon
                  aria-label={`Убрать «${item.name}»`}
                  radius='xl'
                  size='sm'
                  onClick={() => onChange(item, -1)}
                >
                  <Minus aria-hidden='true' />
                </ActionIcon>
                <Text>{quantity}</Text>
                <ActionIcon
                  aria-label={`Добавить «${item.name}»`}
                  radius='xl'
                  size='sm'
                  onClick={() => onChange(item, 1)}
                >
                  <Plus aria-hidden='true' />
                </ActionIcon>
              </Group>
            </div>
          ))}
          <Text fw={700}>Итого {formatPrice(total)}</Text>
        </Stack>
      ) : (
        <Text>Корзина пока пуста</Text>
      )}
    </Drawer>
  )
}
