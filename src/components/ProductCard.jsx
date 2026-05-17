import { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 shadow-lg">

      {/* Product Link */}
      <Link to={`/product/${product.id}`}>

        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover"
        />

        <div className="p-4">

          {/* Category */}
          <p className="text-yellow-400 text-xs uppercase tracking-widest">
            {product.category}
          </p>

          {/* Name */}
          <h2 className="text-lg font-bold text-white mt-2 line-clamp-2">
            {product.name}
          </h2>

          {/* Brand */}
          <p className="text-slate-400 text-sm mt-2">
            {product.brand}
          </p>

          {/* Price */}
          <p className="text-2xl font-extrabold text-white mt-4">
            AED {product.price}
          </p>

        </div>

      </Link>

      {/* Add To Cart */}
      <div className="px-4 pb-4">

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold hover:scale-105 transition duration-300 text-sm"
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;