import type { PizzaCategory } from '@/api/pizzas/types'

export const categories = {
  pizza: 'Пиццы',
  breakfast: 'Завтраки',
  wings: 'Крылышки',
  milkshake: 'Милкшейки'
} satisfies Record<PizzaCategory, string>

export const categoryIds = Object.keys(categories) as PizzaCategory[]
