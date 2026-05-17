import Footer from "../components/Footer";

function WhyChooseUs() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Hero */}
      <div className="bg-[#0A2540] text-white py-20 border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-blue-200 uppercase tracking-[5px] text-sm">
            Why Choose Us
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold mt-5">
            Trusted Electrical Supplier
          </h1>

          <p className="text-slate-300 text-lg leading-8 mt-6 max-w-3xl">
            We provide premium electrical and hardware solutions
            with professional service, quality assurance,
            and reliable delivery across Abu Dhabi and the UAE.
          </p>

        </div>

      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-6">

          {/* Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition duration-300">

            <h2 className="text-2xl font-bold text-[#0A2540]">
              Premium Quality
            </h2>

            <p className="text-slate-600 mt-5 leading-7">
              High-quality electrical and hardware products
              from trusted international brands.
            </p>

          </div>

          {/* Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition duration-300">

            <h2 className="text-2xl font-bold text-[#0A2540]">
              Fast Delivery
            </h2>

            <p className="text-slate-600 mt-5 leading-7">
              Reliable and timely delivery services across
              Abu Dhabi and the UAE.
            </p>

          </div>

          {/* Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition duration-300">

            <h2 className="text-2xl font-bold text-[#0A2540]">
              Expert Support
            </h2>

            <p className="text-slate-600 mt-5 leading-7">
              Professional technical support and guidance
              for residential and industrial projects.
            </p>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default WhyChooseUs;