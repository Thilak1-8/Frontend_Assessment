"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Camera,
  Search,
  ShoppingCart,
  Star,
  UserRound,
} from "lucide-react";

type Category = "All" | "Electronics" | "Clothing" | "Home";

type Product = {
  id: number;
  name: string;
  price: number;
  category: Exclude<Category, "All">;
  brand: string;
  image: string;
  description?: string;
  featured?: boolean;
};

const categories: Category[] = ["All", "Electronics", "Clothing", "Home"];

const products: Product[] = [
  {
    id: 1,
    name: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Stride",
    image: "/products/running-shoes.jpg",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 199,
    category: "Electronics",
    brand: "Soundcore",
    image: "/products/wireless-headphones.jpg",
  },
  {
    id: 3,
    name: "Backpack",
    price: 129,
    category: "Home",
    brand: "Northstar",
    image: "/products/backpack.jpg",
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Pulse",
    image: "/products/smartwatch.jpg",
  },
  {
    id: 5,
    name: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "Sol",
    image: "/products/sunglasses.jpg",
  },
  {
    id: 6,
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Lumix",
    image: "/products/digital-camera.jpg",
  },
  {
    id: 7,
    name: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Basic",
    image: "/products/t-shirt.jpg",
  },
  {
    id: 8,
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Nova",
    image: "/products/smartphone.jpg",
    description:
      "A bright, responsive display and all-day performance, ready to go wherever you do.",
    featured: true,
  },
];

const brands = [...new Set(products.map((product) => product.brand))];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [cartCount, setCartCount] = useState(0);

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
            <button
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              className="cart-button"
              type="button"
            >
              <ShoppingCart aria-hidden="true" size={17} />
              <span>Cart</span>
              <span aria-live="polite" className="cart-badge">{cartCount}</span>
            </button>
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
                  <div className="product-image">
                    <Image
                      alt={product.name}
                      fill
                      loading="eager"
                      sizes={product.featured ? "(max-width: 760px) 100vw, 36vw" : "(max-width: 760px) 50vw, 22vw"}
                      src={product.image}
                    />
                  </div>
                  <div className="product-details">
                    <div className="product-name-price">
                      <h2>{product.name}</h2>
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
                      onClick={() => setCartCount((count) => count + 1)}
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

      <footer className="store-footer">
        <div className="store-footer-inner">
          <div className="footer-column footer-categories">
            <h2>Filters</h2>
            <div className="footer-links">
              {categories.map((item) => <a href="#product-listing-title" key={item}>{item}</a>)}
            </div>
            <p className="copyright">© 2026 American</p>
          </div>
          <div className="footer-column">
            <h2>About Us</h2>
            <div className="footer-links">
              <a href="#product-listing-title">About Us</a>
              <a href="mailto:hello@example.com">Contact</a>
            </div>
          </div>
          <div className="footer-column">
            <h2>Follow Us</h2>
            <div className="social-links">
              <a aria-label="Facebook" href="https://www.facebook.com/"><span className="social-facebook">f</span></a>
              <a aria-label="Twitter" href="https://twitter.com/"><span className="social-x">X</span></a>
              <a aria-label="Instagram" href="https://www.instagram.com/"><Camera aria-hidden="true" size={17} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
