"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Minus, Plus, ShoppingCart } from "lucide-react";
import StoreFooter from "@/components/store-footer";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/lib/products";

type ProductDetailProps = {
  product: Product;
};

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addItem, itemCount } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  function updateQuantity(nextQuantity: number) {
    setQuantity(Math.max(1, Math.min(99, nextQuantity)));
    setCartMessage("");
  }

  function addToCart() {
    addItem(product.id, quantity);
    setCartMessage(
      `Added ${quantity} ${quantity === 1 ? "item" : "items"} to your cart.`,
    );
  }

  return (
    <div className="storefront detail-storefront">
      <header className="store-header">
        <div className="detail-header-inner">
          <Link aria-label="Logo home" className="store-logo" href="/">
            Logo
          </Link>
          <Link className="back-to-products" href="/">
            <ArrowLeft aria-hidden="true" size={16} />
            Back to products
          </Link>
          <Link
            aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            className="cart-button"
            href="/cart"
          >
            <ShoppingCart aria-hidden="true" size={17} />
            <span>Cart</span>
            <span aria-live="polite" className="cart-badge">{itemCount}</span>
          </Link>
        </div>
      </header>

      <main className="detail-main">
        <nav aria-label="Breadcrumb" className="detail-breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#product-listing-title">Products</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail-layout">
          <section aria-label={`${product.name} image`} className="detail-gallery">
            <div className="detail-image-frame">
              <Image
                alt={product.name}
                fill
                loading="eager"
                sizes="(max-width: 760px) 100vw, 52vw"
                src={product.image}
              />
            </div>
            <div className="gallery-caption">
              <span className="gallery-caption-mark"><ShoppingCart aria-hidden="true" size={15} /></span>
              <span>Product image<strong>{product.brand} collection</strong></span>
            </div>
          </section>

          <section aria-labelledby="product-title" className="product-detail-info">
            <span className="detail-brand">{product.brand} collection</span>
            <h1 id="product-title">{product.name}</h1>
            <p className="detail-price">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(product.price)}
            </p>
            <p className="detail-description">{product.description}</p>

            <div className="detail-attributes">
              <div>
                <span>Category</span>
                <strong>{product.category}</strong>
              </div>
              <div>
                <span>Brand</span>
                <strong>{product.brand}</strong>
              </div>
            </div>

            <div className="purchase-row">
              <div className="quantity-control" aria-label="Choose quantity">
                <button
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => updateQuantity(quantity - 1)}
                  type="button"
                >
                  <Minus aria-hidden="true" size={15} />
                </button>
                <span aria-live="polite" className="quantity-value">{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  disabled={quantity >= 99}
                  onClick={() => updateQuantity(quantity + 1)}
                  type="button"
                >
                  <Plus aria-hidden="true" size={15} />
                </button>
              </div>
              <button className="detail-add-button" onClick={addToCart} type="button">
                <ShoppingCart aria-hidden="true" size={17} />
                Add to Cart
              </button>
            </div>
            <p aria-live="polite" className="cart-feedback" role="status">{cartMessage}</p>
          </section>
        </div>

        <section aria-labelledby="reviews-title" className="reviews-section">
          <div className="reviews-heading">
            <div>
              <span className="detail-brand">WHAT CUSTOMERS SAY</span>
              <h2 id="reviews-title">Reviews</h2>
            </div>
            <span className="review-count">0 reviews</span>
          </div>
          <div className="empty-reviews">
            <h3>No reviews yet</h3>
            <p>Be the first to share your experience with the {product.name.toLowerCase()}.</p>
          </div>
        </section>
      </main>

      <StoreFooter />
    </div>
  );
}
