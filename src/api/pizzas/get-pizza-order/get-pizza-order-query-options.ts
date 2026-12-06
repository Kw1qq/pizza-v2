import { queryOptions } from '@tanstack/react-query'

import { pizzaQueryKeys } from '../pizza-query-keys'
import { getPizzaOrder } from './get-pizza-order'

export function getPizzaOrderQueryOptions(orderId: string) {
  return queryOptions({
    queryFn: ({ signal }) => getPizzaOrder({ data: { orderId }, signal }),
    queryKey: pizzaQueryKeys.order(orderId),
    refetchOnWindowFocus: true,
    staleTime: 0
  })
}
