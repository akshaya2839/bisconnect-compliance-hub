import { queryOptions, useQuery } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { LABS, PRODUCTS, type Lab, type Product } from "@/data/bis";
import { apiGetList, apiHealth } from "@/lib/api";
import {
  apiLabSchema,
  apiProductSchema,
  apiStandardSchema,
  toLab,
  toProducts,
} from "@/lib/api-adapters";

// These run with useQuery, so they start in the browser after the page opens and never
// during server rendering. Until the backend answers, and whenever it cannot be reached,
// screens get the sample records from src/data/bis.ts.
const shared = { retry: false, staleTime: 60_000 } as const;

const healthQuery = queryOptions({ queryKey: ["bis", "health"], queryFn: apiHealth, ...shared });

const productsQuery = queryOptions({
  queryKey: ["bis", "products"],
  queryFn: async (): Promise<Product[]> => {
    const [products, standards] = await Promise.all([
      apiGetList("/api/products"),
      apiGetList("/api/standards"),
    ]);
    return toProducts(
      apiProductSchema.array().parse(products),
      apiStandardSchema.array().parse(standards),
    );
  },
  ...shared,
});

const labsQuery = queryOptions({
  queryKey: ["bis", "labs"],
  queryFn: async (): Promise<Lab[]> =>
    apiLabSchema.array().parse(await apiGetList("/api/laboratories")).map(toLab),
  ...shared,
});

export type BackendStatus = "checking" | "connected" | "partial" | "sample";

export type BisData = {
  products: Product[];
  labs: Lab[];
  /** True while the first answer for products is still on its way. */
  productsLoading: boolean;
  status: BackendStatus;
};

export function useBisData(): BisData {
  const health = useQuery(healthQuery);
  const products = useQuery(productsQuery);
  const labs = useQuery(labsQuery);
  // A page section can finish hydrating after the backend has answered; it must still start
  // from the sample data the server rendered, then switch.
  const hydrated = useHydrated();
  if (!hydrated) return { products: PRODUCTS, labs: LABS, productsLoading: true, status: "checking" };

  let status: BackendStatus = "sample";
  if (health.isPending || products.isPending || labs.isPending) status = "checking";
  else if (health.isSuccess && products.isSuccess && labs.isSuccess) status = "connected";
  else if (products.isSuccess || labs.isSuccess) status = "partial";

  return {
    products: products.data ?? PRODUCTS,
    labs: labs.data ?? LABS,
    productsLoading: products.isPending,
    status,
  };
}

export function findProduct(products: Product[], id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function labsFor(labs: Lab[], categoryId: string): Lab[] {
  return labs.filter((l) => l.categoryIds.includes(categoryId));
}
