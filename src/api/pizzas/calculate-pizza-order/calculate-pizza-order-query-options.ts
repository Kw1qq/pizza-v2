import { queryOptions } from '@tanstack/react-query'

import type { CalculatePizzaOrderInput } from './calculate-pizza-order'

import { pizzaQueryKeys } from '../pizza-query-keys'
import { calculatePizzaOrder } from './calculate-pizza-order'

export function calculatePizzaOrderQueryOptions(input: CalculatePizzaOrderInput) {
  return queryOptions({
    queryFn: ({ signal }) => calculatePizzaOrder({ data: input, signal }),
    queryKey: pizzaQueryKeys.calculate(input),
    staleTime: 0
  })
}
