import { Suspense } from "react";
import StoreFooter from "@/components/store-footer";
import StoreHeader from "@/components/store-header";
import ProductListing from "./product-listing";

function ListingFallback() {
  return (
    <main className="store-main">
      <div className="listing-loading" role="status">Loading products...</div>
    </main>
  );
}

export default function Home() {
  return (
    <div className="storefront">
      <StoreHeader />
      <Suspense fallback={<ListingFallback />}>
        <ProductListing />
      </Suspense>
      <StoreFooter />
    </div>
  );
}
