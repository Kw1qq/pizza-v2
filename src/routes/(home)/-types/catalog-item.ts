import type { PizzaCategory } from '@/api/pizzas/types'

export interface CatalogItem {
  badge?: string
  category: PizzaCategory
  featured?: boolean
  id: string
  image?: string
  name: string
  price: number
}
