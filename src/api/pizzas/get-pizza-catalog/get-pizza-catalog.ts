import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import { apiClient } from '@/api/client.server'

import type { PizzaProduct } from '../types'

import { pizzaCategorySchema } from '../types'

interface GetPizzaCatalogResponse {
  catalog: PizzaProduct[]
  reason?: string
  success: true
}

export const getPizzaCatalog = createServerFn({ method: 'GET' })
  .validator(z.object({ category: pizzaCategorySchema.optional() }).optional())
  .handler(async ({ data }) => {
    const response = await apiClient.get<GetPizzaCatalogResponse>('/pizzas/catalog', {
      params: data
    })

    return response.data
  })
