import { useState } from "react";

import {
  Trash2,
  Plus,
} from "lucide-react";

function AdminProducts() {

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "LED Panel Light",
      price: 120,
      category: "Lighting",
    },

    {
      id: 2,
      name: "Outdoor Flood Light",
      price: 180,
      category: "Outdoor",
    },

    {
      id: 3,
      name: "Switch & Socket",
      price: 35,
      category: "Accessories",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
  });

  // Handle Inputs
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add Product
  const handleAddProduct = () => {

    if (
      !formData.name ||
      !formData.price ||
      !formData.category
    ) {
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name,
      price: formData.price,
      category: formData.category,
    };

    setProducts([...products, newProduct]);

    setFormData({
      name: "",
      price: "",
      category: "",
    });
  };

  // Delete Product
  const handleDelete = (id) => {

    setProducts(
      products.filter(
        (product) => product.id !== id
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center justify-between mb-12">

          <div>

            <p className="text-yellow-400 uppercase tracking-[5px]">
              Admin Products
            </p>

            <h1 className="text-5xl font-extrabold mt-4">
              Product Management
            </h1>

          </div>

        </div>

        {/* Add Product Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-14">

          <h2 className="text-3xl font-bold mb-8">
            Add New Product
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

          </div>

          <button
            onClick={handleAddProduct}
            className="mt-8 bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition"
          >
            <Plus size={20} />
            Add Product
          </button>

        </div>

        {/* Products Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-800">

              <tr>

                <th className="text-left p-6">
                  Product
                </th>

                <th className="text-left p-6">
                  Category
                </th>

                <th className="text-left p-6">
                  Price
                </th>

                <th className="text-left p-6">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {products.map((product) => (

                <tr
                  key={product.id}
                  className="border-t border-slate-800"
                >

                  <td className="p-6 font-semibold">
                    {product.name}
                  </td>

                  <td className="p-6 text-slate-400">
                    {product.category}
                  </td>

                  <td className="p-6 text-yellow-400 font-bold">
                    AED {product.price}
                  </td>

                  <td className="p-6">

                    <button
                      onClick={() =>
                        handleDelete(product.id)
                      }
                      className="bg-red-500 p-3 rounded-xl hover:scale-110 transition"
                    >
                      <Trash2 size={18} />
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AdminProducts;