"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Star,
  UserRound,
} from "lucide-react";
import StoreFooter from "@/components/store-footer";
import { useCart } from "@/components/cart-provider";
import { brands, categories, products, type Category } from "@/lib/products";

export default function Home() {
  const { addItem, itemCount } = useCart();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    const matchesPrice = product.price <= maxPrice;
    const matchesBrand =
      selectedBrands.length === 0 || selectedBrands.includes(product.brand);

    return matchesSearch && matchesCategory && matchesPrice && matchesBrand;
  });

  function toggleBrand(brand: string) {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((selected) => selected !== brand)
        : [...current, brand],
    );
  }

  return (
    <div className="storefront">
      <header className="store-header">
        <div className="store-header-inner">
          <Link aria-label="Logo home" className="store-logo" href="/">
            Logo
          </Link>

          <label className="search-box">
            <Search aria-hidden="true" size={17} />
            <input
              aria-label="Search products"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for products..."
              type="search"
              value={query}
            />
          </label>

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

      <main className="store-main">
        <aside aria-label="Product filters" className="filter-sidebar">
          <section className="filter-panel filter-panel-primary">
            <h2>Filters</h2>
            <fieldset className="filter-group">
              <legend>Category</legend>
              {categories.map((item) => (
                <label className="filter-option" key={item}>
                  <input
                    checked={category === item}
                    name="category"
                    onChange={() => setCategory(item)}
                    type="radio"
                    value={item}
                  />
                  <span>{item}</span>
                </label>
              ))}
            </fieldset>

            <div className="filter-group price-filter">
              <label htmlFor="price-range">Price</label>
              <input
                aria-label="Maximum price"
                id="price-range"
                max="1000"
                min="0"
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                step="10"
                type="range"
                value={maxPrice}
              />
              <div className="range-labels"><span>$0</span><span>${maxPrice}</span></div>
            </div>
          </section>

          <section className="filter-panel filter-panel-brands">
            <h2>Brand</h2>
            <fieldset className="filter-group">
              <legend className="visually-hidden">Brand</legend>
              {brands.map((brand) => (
                <label className="filter-option" key={brand}>
                  <input
                    checked={selectedBrands.includes(brand)}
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
              <button
                className="reset-filters"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setMaxPrice(1000);
                  setSelectedBrands([]);
                }}
                type="button"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      <StoreFooter />
    </div>
  );
}
