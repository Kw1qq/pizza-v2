import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import { apiClient } from '@/api/client.server'

import type { PizzaCommission } from '../types'

import { pizzaOrderedItemSchema } from '../types'

const calculatePizzaOrderSchema = z.object({ items: z.array(pizzaOrderedItemSchema) })

export type CalculatePizzaOrderInput = z.input<typeof calculatePizzaOrderSchema>

interface CalculatePizzaOrderResponse {
  commission: PizzaCommission
  items: {
    name: string
    productId: string
    quantity: number
    totalPrice: number
    unitPrice: number
  }[]
  itemsPrice: number
  reason?: string
  success: true
  totalPrice: number
}

export const calculatePizzaOrder = createServerFn({ method: 'POST' })
  .validator(calculatePizzaOrderSchema)
  .handler(async ({ data }) => {
    const response = await apiClient.post<CalculatePizzaOrderResponse>('/pizzas/calculate', data)

    return response.data
  })
