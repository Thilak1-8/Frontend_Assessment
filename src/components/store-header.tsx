"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, UserRound } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import {
  parseCatalogFilters,
  serializeCatalogFilters,
} from "@/lib/catalog-filters";

export default function StoreHeader() {
  const { itemCount } = useCart();

  return (
    <header className="store-header">
      <div className="store-header-inner">
        <Link aria-label="Logo home" className="store-logo" href="/">
          Logo
        </Link>

        <Suspense fallback={<SearchFallback />}>
          <ProductSearch />
        </Suspense>

        <div className="header-actions">
          <Link
            aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            className="cart-button"
            href="/cart"
          >
            <ShoppingCart aria-hidden="true" size={17} />
            <span>Cart</span>
            <span aria-live="polite" className="cart-badge">{itemCount}</span>
          </Link>
          <button aria-label="Your profile" className="profile-button" type="button">
            <UserRound aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

function ProductSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = parseCatalogFilters(searchParams);

  function updateSearch(value: string) {
    const params = serializeCatalogFilters(searchParams, {
      ...filters,
      search: value,
    });
    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <label className="search-box">
      <Search aria-hidden="true" size={17} />
      <input
        aria-label="Search products"
        onChange={(event) => updateSearch(event.currentTarget.value)}
        placeholder="Search for products..."
        type="search"
        value={filters.search}
      />
    </label>
  );
}

function SearchFallback() {
  return (
    <label className="search-box">
      <Search aria-hidden="true" size={17} />
      <input aria-label="Search products" placeholder="Search for products..." readOnly />
    </label>
  );
}
