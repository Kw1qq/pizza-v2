import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import type { PizzaOrderResponse } from '../types'

import { apiClient } from '../../client.server'
import { pizzaOrderedItemSchema } from '../types'

const createPizzaPaymentSchema = z.object({
  items: z.array(pizzaOrderedItemSchema),
  person: z.object({ phone: z.string().min(1) }),
  receiverAddress: z.object({
    apartment: z.string(),
    comment: z.string().optional(),
    house: z.string(),
    street: z.string()
  })
})

export type CreatePizzaPaymentInput = z.input<typeof createPizzaPaymentSchema>

export const createPizzaPayment = createServerFn({ method: 'POST' })
  .validator(createPizzaPaymentSchema)
  .handler(async ({ data }) => {
    const response = await apiClient.post<PizzaOrderResponse>('/pizzas/payment', data)

    return response.data
  })
