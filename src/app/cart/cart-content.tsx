"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import StoreFooter from "@/components/store-footer";
import { useCart } from "@/components/cart-provider";
import { getProductById, type Product } from "@/lib/products";

type CartLine = {
  product: Product;
  quantity: number;
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function CartContent() {
  const { items, itemCount, updateQuantity, removeItem } = useCart();
  const cartLines = items.map((item): CartLine => {
    const product = getProductById(String(item.productId));

    if (!product) {
      throw new Error(`Cart contains unknown product ID: ${item.productId}`);
    }

    return { product, quantity: item.quantity };
  });
  const subtotal = cartLines.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  );

  return (
    <div className="storefront cart-storefront">
      <header className="store-header">
        <div className="detail-header-inner">
          <Link aria-label="Logo home" className="store-logo" href="/">
            Logo
          </Link>
          <Link className="back-to-products" href="/">
            <ArrowLeft aria-hidden="true" size={16} />
            Continue shopping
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

      <main className="cart-main">
        <div className="cart-heading">
          <span className="detail-brand">YOUR SHOPPING BAG</span>
          <h1>Your Cart</h1>
          <p>
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {cartLines.length > 0 ? (
          <div className="cart-layout">
            <section aria-label="Cart items" className="cart-items">
              {cartLines.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <Link
                    aria-label={`View ${product.name} details`}
                    className="cart-item-image"
                    href={`/product/${product.id}`}
                  >
                    <Image
                      alt={product.name}
                      fill
                      sizes="112px"
                      src={product.image}
                    />
                  </Link>

                  <div className="cart-item-info">
                    <div className="cart-item-heading">
                      <div>
                        <Link className="cart-item-name" href={`/product/${product.id}`}>
                          {product.name}
                        </Link>
                        <p>{product.brand} · {product.category}</p>
                      </div>
                      <button
                        aria-label={`Remove ${product.name} from cart`}
                        className="remove-item"
                        onClick={() => removeItem(product.id)}
                        type="button"
                      >
                        <Trash2 aria-hidden="true" size={17} />
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div aria-label={`Quantity: ${quantity}`} className="quantity-control">
                        <button
                          aria-label={`Decrease ${product.name} quantity`}
                          disabled={quantity <= 1}
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          type="button"
                        >
                          −
                        </button>
                        <span className="quantity-value">{quantity}</span>
                        <button
                          aria-label={`Increase ${product.name} quantity`}
                          disabled={quantity >= 99}
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          type="button"
                        >
                          +
                        </button>
                      </div>
                      <strong className="cart-line-price">
                        {currency.format(product.price * quantity)}
                      </strong>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside aria-labelledby="cart-summary-title" className="cart-summary">
              <h2 id="cart-summary-title">Price summary</h2>
              <div className="summary-row">
                <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                <strong>{currency.format(subtotal)}</strong>
              </div>
              <div className="summary-row summary-shipping">
                <span>Shipping &amp; taxes</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="summary-total">
                <span>Total before shipping &amp; taxes</span>
                <strong>{currency.format(subtotal)}</strong>
              </div>
              <p className="summary-note">
                Shipping and taxes are not included in this estimate.
              </p>
              <Link className="continue-shopping" href="/">
                Continue shopping
              </Link>
            </aside>
          </div>
        ) : (
          <section aria-label="Empty cart" className="empty-cart">
            <span className="empty-cart-icon"><ShoppingCart aria-hidden="true" size={26} /></span>
            <h2>Your cart is empty</h2>
            <p>Browse the product listing and add something you love.</p>
            <Link className="continue-shopping" href="/">
              Browse products
            </Link>
          </section>
        )}
      </main>

      <StoreFooter />
    </div>
  );
}
