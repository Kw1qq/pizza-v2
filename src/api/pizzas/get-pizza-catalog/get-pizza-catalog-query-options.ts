import { queryOptions } from '@tanstack/react-query'

import type { PizzaCategory } from '../types'

import { pizzaQueryKeys } from '../pizza-query-keys'
import { getPizzaCatalog } from './get-pizza-catalog'

export function getPizzaCatalogQueryOptions(category?: PizzaCategory) {
  return queryOptions({
    queryFn: ({ signal }) => getPizzaCatalog({ data: { category }, signal }),
    queryKey: pizzaQueryKeys.catalog(category),
    staleTime: 60_000
  })
}
