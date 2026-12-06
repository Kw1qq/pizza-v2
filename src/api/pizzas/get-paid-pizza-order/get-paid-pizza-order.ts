import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import type { PizzaOrderResponse } from '../types'

import { apiClient } from '../../client.server'

export const getPaidPizzaOrder = createServerFn({ method: 'POST' })
  .validator(z.object({ token: z.string().min(1) }))
  .handler(async ({ data }) => {
    const response = await apiClient.get<PizzaOrderResponse>('/pizzas/orders/paid', {
      params: data
    })

    return response.data
  })
