/* eslint-disable @next/next/no-html-link-for-pages */
"use client";
import ProductsList from "./ProductList.jsx";
import { useEffect, useState } from "react";


export default function HomeComponent() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-pulse">
          Modern Store
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Discover amazing products with modern design and unbeatable prices.
        </p>

        <a
          href="/Products"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full font-semibold transition duration-300 hover:scale-110 inline-block"
        >
          Shop Now
        </a>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-6 pb-20">
        <h2 className="text-4xl font-bold mb-10 text-center">
          Featured Products
        </h2>

        <ProductsList products={products} />
      </section>
    </main>
  );
}