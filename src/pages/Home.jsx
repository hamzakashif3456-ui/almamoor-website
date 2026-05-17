import { Link } from "react-router-dom";

import Footer from "../components/Footer";
import FeaturedProducts from "../components/FeaturedProducts";
import Brands from "../components/Brands";
import Reviews from "../components/Reviews";

function Home() {
  return (
    <div className="bg-[#F8FAFC] text-slate-900 overflow-hidden">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#0A2540] to-[#123B63] text-white py-10 lg:py-12">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center">

          {/* LEFT CONTENT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-blue-900/40 border border-blue-400/20 px-4 py-2 rounded-full text-sm text-blue-100 mb-5">
              Trusted UAE Electrical Supplier
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Professional Electrical & Hardware Solutions
            </h1>

            <p className="mt-5 text-slate-300 text-base leading-7 max-w-2xl">
              Al Mamoor Electrical & Hardware LLC provides premium electrical products,
              industrial tools, lighting systems, breakers, switches, cables,
              and hardware supplies for residential, commercial,
              and industrial projects across Abu Dhabi.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-7">

              <Link to="/products">

                <button className="bg-white text-[#0A2540] px-7 py-3 rounded-xl font-semibold hover:bg-slate-100 transition duration-300 shadow-lg">
                  Browse Products
                </button>

              </Link>

              <Link to="/quotation">

                <button className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition duration-300 shadow-lg">
                  Request Quotation
                </button>

              </Link>

            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-4 mt-8">

              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">

                <h2 className="text-2xl font-bold">
                  500+
                </h2>

                <p className="text-sm text-slate-300 mt-1">
                  Products
                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">

                <h2 className="text-2xl font-bold">
                  100%
                </h2>

                <p className="text-sm text-slate-300 mt-1">
                  Quality
                </p>

              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">

                <h2 className="text-2xl font-bold">
                  24/7
                </h2>

                <p className="text-sm text-slate-300 mt-1">
                  Support
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">

            <img
              src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1200&auto=format&fit=crop"
              alt="Electrical Hardware"
              className="rounded-3xl shadow-2xl w-full max-w-md h-[380px] object-cover border border-white/10"
            />

            {/* Floating Info Card */}
            <div className="absolute bottom-5 left-5 bg-white p-5 rounded-2xl shadow-2xl w-72 hidden md:block">

              <p className="text-sm text-slate-500 mb-3 font-medium">
                Professional Electrical Supplies
              </p>

              <div className="space-y-3">

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">

                  <span className="text-slate-700">
                    LED Lighting
                  </span>

                  <span className="text-blue-700 font-semibold">
                    Available
                  </span>

                </div>

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">

                  <span className="text-slate-700">
                    Breakers
                  </span>

                  <span className="text-blue-700 font-semibold">
                    In Stock
                  </span>

                </div>

                <div className="flex items-center justify-between border-b border-slate-200 pb-2">

                  <span className="text-slate-700">
                    Cables
                  </span>

                  <span className="text-blue-700 font-semibold">
                    Ready
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <span className="text-slate-700">
                    Hardware Tools
                  </span>

                  <span className="text-blue-700 font-semibold">
                    Premium
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SERVICES SECTION */}
      <section className="py-12 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-10">

            <p className="text-blue-700 uppercase tracking-[4px] text-sm font-semibold">
              Our Services
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-3 text-[#0A2540]">
              Complete Electrical Supply Solutions
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition duration-300">

              <h3 className="text-lg font-bold text-[#0A2540]">
                Lighting
              </h3>

              <p className="text-slate-600 mt-3 text-sm leading-7">
                LED panels, outdoor lights, industrial lighting systems.
              </p>

            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition duration-300">

              <h3 className="text-lg font-bold text-[#0A2540]">
                Electrical
              </h3>

              <p className="text-slate-600 mt-3 text-sm leading-7">
                Switches, sockets, breakers, cables, and accessories.
              </p>

            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition duration-300">

              <h3 className="text-lg font-bold text-[#0A2540]">
                Industrial
              </h3>

              <p className="text-slate-600 mt-3 text-sm leading-7">
                Control panels, earthing materials, and heavy-duty tools.
              </p>

            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition duration-300">

              <h3 className="text-lg font-bold text-[#0A2540]">
                Delivery
              </h3>

              <p className="text-slate-600 mt-3 text-sm leading-7">
                Fast and reliable delivery across Abu Dhabi and UAE.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURED PRODUCTS */}
      <div className="py-12 border-y border-slate-200 bg-slate-50">

        <FeaturedProducts />

      </div>

      {/* BRANDS */}
      <div className="py-12 bg-white">

        <Brands />

      </div>

      {/* REVIEWS */}
      <div className="py-12 bg-slate-50 border-y border-slate-200">

        <Reviews />

      </div>

      {/* CTA SECTION */}
      <section className="py-14 bg-[#0A2540] text-white">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Need Bulk Electrical Supplies?
          </h2>

          <p className="text-slate-300 mt-5 text-lg leading-8 max-w-3xl mx-auto">
            Contact our team today for customized quotations,
            project pricing, and professional electrical solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">

            <Link to="/quotation">

              <button className="bg-white text-[#0A2540] px-8 py-3 rounded-xl font-semibold hover:bg-slate-100 transition duration-300">
                Request Quotation
              </button>

            </Link>

            <Link to="/contact">

              <button className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-[#0A2540] transition duration-300 font-semibold">
                Contact Us
              </button>

            </Link>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Home;