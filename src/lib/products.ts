export type Category = "All" | "Electronics" | "Clothing" | "Home";

export type Product = {
  id: number;
  name: string;
  price: number;
  category: Exclude<Category, "All">;
  brand: string;
  image: string;
  description: string;
  featured?: boolean;
};

export const categories: Category[] = ["All", "Electronics", "Clothing", "Home"];

export const products: Product[] = [
  {
    id: 1,
    name: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Stride",
    image: "/products/running-shoes.jpg",
    description:
      "Lightweight running shoes with a cushioned sole for comfortable everyday miles.",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 199,
    category: "Electronics",
    brand: "Soundcore",
    image: "/products/wireless-headphones.jpg",
    description:
      "Settle into your favorite playlists with comfortable over-ear wireless audio.",
  },
  {
    id: 3,
    name: "Backpack",
    price: 129,
    category: "Home",
    brand: "Northstar",
    image: "/products/backpack.jpg",
    description:
      "A practical everyday backpack with room for your essentials and more.",
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Pulse",
    image: "/products/smartwatch.jpg",
    description:
      "Keep your day in view with a clean display and useful wrist-ready features.",
  },
  {
    id: 5,
    name: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "Sol",
    image: "/products/sunglasses.jpg",
    description:
      "A timeless pair of lightweight sunglasses made for bright days out.",
  },
  {
    id: 6,
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Lumix",
    image: "/products/digital-camera.jpg",
    description:
      "Capture the moments that matter with a versatile digital camera.",
  },
  {
    id: 7,
    name: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Basic",
    image: "/products/t-shirt.jpg",
    description:
      "An easy-to-wear everyday T-shirt with a comfortable, classic fit.",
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

export const brands = [...new Set(products.map((product) => product.brand))];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => String(product.id) === id);
}
