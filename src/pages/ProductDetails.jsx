import { useParams } from "react-router-dom";
import { useContext } from "react";

import products from "../data/products";
import { CartContext } from "../context/CartContext";

import Footer from "../components/Footer";

function ProductDetails() {

  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useContext(CartContext);

  // Product Not Found
  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-4xl font-bold">
        Product Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Product Image */}
          <div>

            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-3xl shadow-2xl border border-slate-800 object-cover"
            />

          </div>

          {/* Product Info */}
          <div>

            {/* Category */}
            <p className="text-yellow-400 uppercase tracking-[5px]">
              {product.category}
            </p>

            {/* Name */}
            <h1 className="text-5xl md:text-6xl font-extrabold mt-5 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-4xl font-bold mt-8 text-white">
              AED {product.price}
            </p>

            {/* Description */}
            <p className="text-slate-400 text-lg leading-8 mt-8">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="mt-12 bg-slate-900 border border-slate-800 rounded-3xl p-8">

              <h2 className="text-3xl font-bold mb-8">
                Specifications
              </h2>

              <div className="space-y-5">

                <div className="flex justify-between border-b border-slate-800 pb-4">
                  <span className="text-slate-400">
                    Brand
                  </span>

                  <span>
                    {product.brand}
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-800 pb-4">
                  <span className="text-slate-400">
                    Voltage
                  </span>

                  <span>
                    {product.voltage}
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-800 pb-4">
                  <span className="text-slate-400">
                    Warranty
                  </span>

                  <span>
                    {product.warranty}
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-800 pb-4">
                  <span className="text-slate-400">
                    Size
                  </span>

                  <span>
                    {product.size}
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-800 pb-4">
                  <span className="text-slate-400">
                    Availability
                  </span>

                  <span className="text-green-400">
                    In Stock
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-800 pb-4">
                  <span className="text-slate-400">
                    Delivery
                  </span>

                  <span>
                    Abu Dhabi & UAE
                  </span>
                </div>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mt-10">

              <button
                onClick={() => addToCart(product)}
                className="bg-yellow-400 text-black px-10 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300"
              >
                Add To Cart
              </button>

              <button className="border border-slate-700 px-10 py-4 rounded-2xl hover:bg-slate-900 transition duration-300">
                WhatsApp Inquiry
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default ProductDetails;