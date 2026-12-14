import { brands, categories, type Category } from "@/lib/products";

export const DEFAULT_PRICE_RANGE = {
  min: 0,
  max: 1000,
};

export type CatalogFilters = {
  category: Category;
  minPrice: number;
  maxPrice: number;
  search: string;
  selectedBrands: string[];
};

type SearchParamsReader = {
  get(name: string): string | null;
  getAll(name: string): string[];
  toString(): string;
};

export function parseCatalogFilters(params: SearchParamsReader): CatalogFilters {
  const categoryValue = params.get("category")?.toLowerCase();
  const category =
    categories.find((item) => item.toLowerCase() === categoryValue) ?? "All";
  const priceMatch = /^(\d+)-(\d+)$/.exec(params.get("price") ?? "");
  const parsedMin = priceMatch ? Number(priceMatch[1]) : DEFAULT_PRICE_RANGE.min;
  const parsedMax = priceMatch ? Number(priceMatch[2]) : DEFAULT_PRICE_RANGE.max;
  const validPriceRange =
    Number.isSafeInteger(parsedMin) &&
    Number.isSafeInteger(parsedMax) &&
    parsedMin >= 0 &&
    parsedMin <= parsedMax &&
    parsedMax <= DEFAULT_PRICE_RANGE.max;

  return {
    category,
    minPrice: validPriceRange ? parsedMin : DEFAULT_PRICE_RANGE.min,
    maxPrice: validPriceRange ? parsedMax : DEFAULT_PRICE_RANGE.max,
    search: params.get("search") ?? "",
    selectedBrands: [...new Set(params.getAll("brand"))].filter((brand) =>
      brands.includes(brand),
    ),
  };
}

export function serializeCatalogFilters(
  currentParams: SearchParamsReader,
  filters: CatalogFilters,
): URLSearchParams {
  const params = new URLSearchParams(currentParams.toString());

  if (filters.category === "All") {
    params.delete("category");
  } else {
    params.set("category", filters.category.toLowerCase());
  }

  params.set("price", `${filters.minPrice}-${filters.maxPrice}`);

  const search = filters.search.trim();
  if (search) {
    params.set("search", search);
  } else {
    params.delete("search");
  }

  params.delete("brand");
  for (const brand of filters.selectedBrands) {
    params.append("brand", brand);
  }

  return params;
}
