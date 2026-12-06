import { queryOptions } from '@tanstack/react-query'

import { pizzaQueryKeys } from '../pizza-query-keys'
import { getPizzaOrders } from './get-pizza-orders'

export function getPizzaOrdersQueryOptions() {
  return queryOptions({
    queryFn: ({ signal }) => getPizzaOrders({ signal }),
    queryKey: pizzaQueryKeys.orders,
    refetchOnWindowFocus: true,
    staleTime: 0
  })
}
