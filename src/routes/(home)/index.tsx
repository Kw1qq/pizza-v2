import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { getPizzaCatalogQueryOptions } from '@/api/pizzas/get-pizza-catalog/get-pizza-catalog-query-options'

import { CatalogError } from './-components/catalog-error'
import { HomeCatalog } from './-components/home-catalog'
import { toCatalogItem } from './-utils/to-catalog-item'

export const Route = createFileRoute('/(home)/')({
  component: HomePage,
  errorComponent: CatalogError,
  loader: async ({ context }) => {
    await context.queryClient.query(getPizzaCatalogQueryOptions())
  }
})

function HomePage() {
  const { data } = useSuspenseQuery(getPizzaCatalogQueryOptions())
  const items = data.catalog.filter(({ sizes }) => sizes.length > 0).map(toCatalogItem)

  return <HomeCatalog items={items} />
}
