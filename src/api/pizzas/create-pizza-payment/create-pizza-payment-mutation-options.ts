import { mutationOptions } from '@tanstack/react-query'

import type { CreatePizzaPaymentInput } from './create-pizza-payment'

import { pizzaQueryKeys } from '../pizza-query-keys'
import { createPizzaPayment } from './create-pizza-payment'

export function createPizzaPaymentMutationOptions() {
  return mutationOptions({
    mutationFn: (input: CreatePizzaPaymentInput) => createPizzaPayment({ data: input }),
    onSuccess: (_response, _input, _result, { client }) =>
      client.invalidateQueries({ queryKey: pizzaQueryKeys.orders }),
    retry: false
  })
}
