import type { Metadata } from "next";
import CartContent from "./cart-content";

export const metadata: Metadata = {
  title: "Your Cart | Frontend Assessment",
  description: "Review and update the products in your shopping cart.",
};

export default function CartPage() {
  return <CartContent />;
}
