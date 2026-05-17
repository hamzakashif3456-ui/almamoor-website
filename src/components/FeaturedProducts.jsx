const products = [
  {
    name: "LED Panel Light",
    price: "AED 120",
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f",
  },
  {
    name: "Outdoor Flood Light",
    price: "AED 180",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f",
  },
  {
    name: "Switch & Socket",
    price: "AED 35",
    image:
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b",
  },
];

function FeaturedProducts() {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-900">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">

          {products.map((product, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white">
                  {product.name}
                </h3>

                <p className="text-yellow-500 text-xl font-bold mt-3">
                  {product.price}
                </p>

                <button className="mt-5 w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-yellow-500 hover:text-black transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;