import { mutationOptions } from '@tanstack/react-query'

import { pizzaQueryKeys } from '../pizza-query-keys'
import { cancelPizzaOrder } from './cancel-pizza-order'

export function cancelPizzaOrderMutationOptions() {
  return mutationOptions({
    mutationFn: (orderId: string) => cancelPizzaOrder({ data: { orderId } }),
    onSuccess: (_response, _orderId, _result, { client }) =>
      client.invalidateQueries({ queryKey: pizzaQueryKeys.orders }),
    retry: false
  })
}
