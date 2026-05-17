function Brands() {

  const brands = [
    "Schneider",
    "ABB",
    "Philips",
    "Osram",
    "Bosch",
    "MK Electric",
  ];

  return (
    <section className="py-24 bg-black text-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="text-yellow-400 uppercase tracking-[5px]">
            Trusted Brands
          </p>

          <h2 className="text-5xl font-extrabold mt-5">
            Brands We Deal With
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {brands.map((brand, index) => (

            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex items-center justify-center text-xl font-bold hover:border-yellow-400 transition"
            >
              {brand}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Brands;