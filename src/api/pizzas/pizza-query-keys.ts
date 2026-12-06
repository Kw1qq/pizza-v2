import type { CalculatePizzaOrderInput } from './calculate-pizza-order/calculate-pizza-order'
import type { PizzaCategory } from './types'

const orders = ['pizzas', 'orders'] as const

export const pizzaQueryKeys = {
  calculate: (input: CalculatePizzaOrderInput) => ['pizzas', 'calculate', input] as const,
  catalog: (category?: PizzaCategory) => ['pizzas', 'catalog', category ?? null] as const,
  order: (orderId: string) => [...orders, orderId] as const,
  orders
}
