import { useState } from "react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Products() {

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  // Categories
  const categories = [
    "All",
    "Lighting",
    "Outdoor",
    "Accessories",
    "Industrial",
    "Cables",
    "Fans",
    "Breakers",
    "Tools",
    "Solar",
  ];

  // Filter Products
  const filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Hero Section */}
      <div className="bg-[#0A2540] text-white py-16 border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-blue-200 uppercase tracking-[5px] text-sm">
            Our Products
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
            Electrical Collection
          </h1>

        </div>

      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Search */}
        <div className="mb-8">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-white border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700 shadow-sm"
          />

        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`flex items-center gap-2 px-5 py-3 rounded-md font-semibold transition border-2 text-sm ${
                selectedCategory === category
                  ? "bg-[#0A2540] text-white border-orange-400"
                  : "bg-[#132F4C] text-white border-transparent hover:border-orange-300"
              }`}
            >

              {/* Menu Icon ONLY for All */}
              {category === "All" && (
                <span className="text-lg">
                  ☰
                </span>
              )}

              {category}

            </button>
          ))}

        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default Products;