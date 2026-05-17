import Footer from "../components/Footer";

function HelpCenter() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <p className="text-yellow-400 uppercase tracking-[5px]">
          Support Center
        </p>

        <h1 className="text-6xl font-extrabold mt-5">
          How Can We Help?
        </h1>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

            <h2 className="text-3xl font-bold">
              Delivery
            </h2>

            <p className="text-slate-400 mt-5 leading-8">
              Fast and reliable delivery services across Abu Dhabi and UAE.
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

            <h2 className="text-3xl font-bold">
              Warranty
            </h2>

            <p className="text-slate-400 mt-5 leading-8">
              Quality-tested products with warranty support.
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

            <h2 className="text-3xl font-bold">
              Technical Support
            </h2>

            <p className="text-slate-400 mt-5 leading-8">
              Professional assistance for electrical products and installations.
            </p>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default HelpCenter;