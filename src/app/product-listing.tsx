"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, Star } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import {
  DEFAULT_PRICE_RANGE,
  parseCatalogFilters,
  serializeCatalogFilters,
  type CatalogFilters,
} from "@/lib/catalog-filters";
import { brands, categories, products } from "@/lib/products";

export default function ProductListing() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = parseCatalogFilters(searchParams);
  const { addItem } = useCart();

  const query = filters.search.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const searchableText = [
      product.name,
      product.brand,
      product.category,
      product.description,
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);
    const matchesCategory =
      filters.category === "All" || product.category === filters.category;
    const matchesPrice =
      product.price >= filters.minPrice && product.price <= filters.maxPrice;
    const matchesBrand =
      filters.selectedBrands.length === 0 ||
      filters.selectedBrands.includes(product.brand);

    return matchesSearch && matchesCategory && matchesPrice && matchesBrand;
  });

  function updateFilters(updates: Partial<CatalogFilters>, replace = false) {
    const params = serializeCatalogFilters(searchParams, {
      ...filters,
      ...updates,
    });
    const queryString = params.toString();
    const href = queryString ? `${pathname}?${queryString}` : pathname;

    if (replace) {
      router.replace(href, { scroll: false });
    } else {
      router.push(href, { scroll: false });
    }
  }

  function toggleBrand(brand: string) {
    const selectedBrands = filters.selectedBrands.includes(brand)
      ? filters.selectedBrands.filter((selected) => selected !== brand)
      : [...filters.selectedBrands, brand];

    updateFilters({ selectedBrands });
  }

  function clearFilters() {
    router.replace(pathname, { scroll: false });
  }

  return (
    <main className="store-main">
      <aside aria-label="Product filters" className="filter-sidebar">
        <section className="filter-panel filter-panel-primary">
          <h2>Filters</h2>
          <fieldset className="filter-group">
            <legend>Category</legend>
            {categories.map((item) => (
              <label className="filter-option" key={item}>
                <input
                  checked={filters.category === item}
                  name="category"
                  onChange={() => updateFilters({ category: item })}
                  type="radio"
                  value={item}
                />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>

          <div className="filter-group price-filter">
            <span className="price-filter-title">Price range</span>
            <label className="price-min-control" htmlFor="minimum-price">
              <span>From</span>
              <input
                id="minimum-price"
                max={filters.maxPrice}
                min="0"
                onChange={(event) => {
                  const value = Number(event.currentTarget.value);
                  if (Number.isFinite(value)) {
                    updateFilters({
                      minPrice: Math.min(filters.maxPrice, Math.max(0, value)),
                    }, true);
                  }
                }}
                step="1"
                type="number"
                value={filters.minPrice}
              />
            </label>
            <label className="price-max-label" htmlFor="price-range">To</label>
            <input
              aria-label="Maximum price"
              id="price-range"
              max={DEFAULT_PRICE_RANGE.max}
              min={filters.minPrice}
              onChange={(event) =>
                updateFilters({ maxPrice: Number(event.currentTarget.value) }, true)
              }
              step="1"
              type="range"
              value={filters.maxPrice}
            />
            <div className="range-labels">
              <span>${filters.minPrice}</span>
              <span>${filters.maxPrice}</span>
            </div>
          </div>
        </section>

        <section className="filter-panel filter-panel-brands">
          <h2>Brand</h2>
          <fieldset className="filter-group">
            <legend className="visually-hidden">Brand</legend>
            {brands.map((brand) => (
              <label className="filter-option" key={brand}>
                <input
                  checked={filters.selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  type="checkbox"
                  value={brand}
                />
                <span>{brand}</span>
              </label>
            ))}
          </fieldset>
        </section>
      </aside>

      <section aria-labelledby="product-listing-title" className="product-section">
        <div className="product-heading">
          <div>
            <h1 id="product-listing-title">Product Listing</h1>
            <p>{filteredProducts.length} products to explore</p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article
                className={`product-card${product.featured ? " product-card-featured" : ""}`}
                key={product.id}
              >
                <Link
                  aria-label={`View ${product.name} details`}
                  className="product-image"
                  href={`/product/${product.id}`}
                >
                  <Image
                    alt={product.name}
                    fill
                    loading="eager"
                    sizes={product.featured ? "(max-width: 760px) 100vw, 36vw" : "(max-width: 760px) 50vw, 22vw"}
                    src={product.image}
                  />
                </Link>
                <div className="product-details">
                  <div className="product-name-price">
                    <h2>
                      <Link className="product-name-link" href={`/product/${product.id}`}>
                        {product.name}
                      </Link>
                    </h2>
                    <p className="product-price">${product.price}</p>
                  </div>
                  {product.featured && (
                    <div className="featured-description">
                      <div aria-label="Rated 4 out of 5 stars" className="product-rating" role="img">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            aria-hidden="true"
                            fill={star < 5 ? "currentColor" : "none"}
                            key={star}
                            size={14}
                          />
                        ))}
                      </div>
                      <p>{product.description}</p>
                      <span>Category</span>
                      <strong>{product.category}</strong>
                    </div>
                  )}
                  <button
                    className="add-to-cart"
                    onClick={() => addItem(product.id)}
                    type="button"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <Search aria-hidden="true" size={22} />
            <h2>No products found</h2>
            <p>Try changing your search or filters.</p>
            <button className="reset-filters" onClick={clearFilters} type="button">
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
