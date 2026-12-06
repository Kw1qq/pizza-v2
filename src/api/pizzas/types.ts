import { z } from 'zod'

export const pizzaCategorySchema = z.enum(['pizza', 'breakfast', 'wings', 'milkshake'])

const pizzaSizeSchema = z.enum(['small', 'medium', 'large'])
const pizzaOptionSchema = z.enum([
  'crust_thin',
  'crust_thick',
  'crust_cheese',
  'cream_with',
  'cream_without'
])
const pizzaIngredientSchema = z.enum([
  'pineapple',
  'mozzarella',
  'pepperoni',
  'green_pepper',
  'mushrooms',
  'basil',
  'cheddar',
  'parmesan',
  'feta',
  'ham',
  'pickle',
  'tomato',
  'bacon',
  'onion',
  'chile',
  'shrimp',
  'chicken_fillet',
  'meatballs'
])

export const pizzaOrderedItemSchema = z.object({
  _id: z.string().min(1),
  category: pizzaCategorySchema,
  option: pizzaOptionSchema.optional(),
  quantity: z.int().positive(),
  size: pizzaSizeSchema.optional(),
  toppings: z.array(pizzaIngredientSchema).optional()
})

export const pizzaOrderIdSchema = z.object({
  orderId: z.string().refine((value) => value !== '' && value !== '.' && value !== '..')
})

export type PizzaCategory = z.infer<typeof pizzaCategorySchema>
type PizzaSize = z.infer<typeof pizzaSizeSchema>
type PizzaOption = z.infer<typeof pizzaOptionSchema>
type PizzaIngredient = z.infer<typeof pizzaIngredientSchema>

export interface PizzaProduct {
  _id: string
  allergens: string[]
  calories: number
  carbohydrates: string
  category: PizzaCategory
  description: string
  img: string
  ingredients?: { img: string; price: number; type: PizzaIngredient }[]
  isGlutenFree: boolean
  isHit: boolean
  isNovelty: boolean
  isVegetarian: boolean
  name: string
  options?: { price: number; type: PizzaOption }[]
  protein: string
  sizes: { price: number; type: PizzaSize; volume?: number }[]
  sodium: string
  totalFat: string
}

export interface PizzaCommission {
  amount: number
  currency: string
}

interface PizzaAddress {
  apartment: string
  comment: string
  house: string
  street: string
}

interface PizzaPerson {
  firstname: string
  lastname: string
  middlename: string
  phone: string
}

type PizzaOrderStatus =
  'awaiting_payment' | 'canceled' | 'in_processing' | 'on_my_way' | 'success' | 'waiting_courier'

export interface PizzaOrder {
  _id: string
  cancellable: boolean
  commission: PizzaCommission
  createdAt: string
  items: z.infer<typeof pizzaOrderedItemSchema>[]
  itemsPrice: number
  person: PizzaPerson
  receiverAddress: PizzaAddress
  status: PizzaOrderStatus
  totalPrice: number
  transactionId: string | null
  updatedAt: string
}

export interface PizzaOrderResponse {
  order: PizzaOrder
  reason?: string
  success: true
}
