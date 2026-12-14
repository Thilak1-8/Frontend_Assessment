import { Camera } from "lucide-react";
import Link from "next/link";
import { categories } from "@/lib/products";

export default function StoreFooter() {
  return (
    <footer className="store-footer">
      <div className="store-footer-inner">
        <div className="footer-column footer-categories">
          <h2>Filters</h2>
          <div className="footer-links">
            {categories.map((item) => (
              <Link href="/#product-listing-title" key={item}>{item}</Link>
            ))}
          </div>
          <p className="copyright">© 2026 American</p>
        </div>
        <div className="footer-column">
          <h2>About Us</h2>
          <div className="footer-links">
            <Link href="/#product-listing-title">About Us</Link>
            <a href="mailto:hello@example.com">Contact</a>
          </div>
        </div>
        <div className="footer-column">
          <h2>Follow Us</h2>
          <div className="social-links">
            <a aria-label="Facebook" href="https://www.facebook.com/">
              <span className="social-facebook">f</span>
            </a>
            <a aria-label="Twitter" href="https://twitter.com/">
              <span className="social-x">X</span>
            </a>
            <a aria-label="Instagram" href="https://www.instagram.com/">
              <Camera aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
