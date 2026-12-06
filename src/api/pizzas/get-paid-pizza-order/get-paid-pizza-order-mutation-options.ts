import { mutationOptions } from '@tanstack/react-query'

import { getPaidPizzaOrder } from './get-paid-pizza-order'

export function getPaidPizzaOrderMutationOptions() {
  return mutationOptions({
    mutationFn: (token: string) => getPaidPizzaOrder({ data: { token } }),
    retry: false
  })
}
