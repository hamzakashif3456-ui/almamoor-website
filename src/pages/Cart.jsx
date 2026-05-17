import { useContext, useState } from "react";

import {
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

import { CartContext } from "../context/CartContext";

import Footer from "../components/Footer";

function Cart() {

  const [deliveryType, setDeliveryType] =
    useState("delivery");

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useContext(CartContext);

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const deliveryFee =
    deliveryType === "delivery" ? 20 : 0;

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Hero */}
      <div className="bg-[#0A2540] text-white py-16 border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-blue-200 uppercase tracking-[5px] text-sm">
            Shopping Cart
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
            Your Cart Items
          </h1>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">

        {cart.length === 0 ? (

          <div className="text-center mt-24">

            <h2 className="text-4xl font-bold text-[#0A2540]">
              Your Cart Is Empty
            </h2>

            <p className="text-slate-500 mt-5">
              Add products to continue shopping.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-5">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row gap-5 items-center justify-between shadow-sm"
                >

                  {/* Product Info */}
                  <div className="flex items-center gap-5">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-xl object-cover border border-slate-200"
                    />

                    <div>

                      <p className="text-blue-700 uppercase text-xs tracking-widest">
                        {item.category}
                      </p>

                      <h2 className="text-xl font-bold mt-2 text-[#0A2540]">
                        {item.name}
                      </h2>

                      <p className="text-slate-500 mt-2">
                        AED {item.price}
                      </p>

                    </div>

                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-4">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="bg-slate-100 p-3 rounded-full hover:bg-blue-700 hover:text-white transition"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="text-xl font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="bg-slate-100 p-3 rounded-full hover:bg-blue-700 hover:text-white transition"
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                  {/* Delete */}
                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    className="bg-red-500 p-3 rounded-full hover:scale-110 transition text-white"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              ))}

            </div>

            {/* Summary */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7 h-fit shadow-sm">

              <h2 className="text-2xl font-bold mb-8 text-[#0A2540]">
                Order Summary
              </h2>

              {/* Delivery Type */}
              <div className="mb-8">

                <h3 className="text-lg font-bold mb-4">
                  Delivery Method
                </h3>

                <div className="space-y-3">

                  <button
                    onClick={() =>
                      setDeliveryType("delivery")
                    }
                    className={`w-full py-3 rounded-xl border transition font-medium ${
                      deliveryType === "delivery"
                        ? "bg-blue-700 text-white border-blue-700"
                        : "border-slate-300 hover:border-blue-700"
                    }`}
                  >
                    Home Delivery (AED 20)
                  </button>

                  <button
                    onClick={() =>
                      setDeliveryType("pickup")
                    }
                    className={`w-full py-3 rounded-xl border transition font-medium ${
                      deliveryType === "pickup"
                        ? "bg-blue-700 text-white border-blue-700"
                        : "border-slate-300 hover:border-blue-700"
                    }`}
                  >
                    Store Pickup (Free)
                  </button>

                </div>

              </div>

              <div className="flex justify-between text-base mb-4">

                <span className="text-slate-500">
                  Products
                </span>

                <span>
                  {cart.length}
                </span>

              </div>

              <div className="flex justify-between text-base mb-4">

                <span className="text-slate-500">
                  Delivery
                </span>

                <span>
                  AED {deliveryFee}
                </span>

              </div>

              <div className="border-t border-slate-200 pt-5 flex justify-between text-2xl font-bold">

                <span>Total</span>

                <span className="text-blue-700">
                  AED {totalPrice + deliveryFee}
                </span>

              </div>

              <button className="w-full mt-8 bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-semibold transition">
                Proceed To Checkout
              </button>

            </div>

          </div>
        )}

      </div>

      <Footer />

    </div>
  );
}

export default Cart;