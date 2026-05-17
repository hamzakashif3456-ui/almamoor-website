import Footer from "../components/Footer";

function Quotation() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Hero */}
      <div className="bg-[#0A2540] text-white py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-yellow-400 uppercase tracking-[5px] text-sm">
            Business Inquiry
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold mt-5">
            Request A Quotation
          </h1>

        </div>

      </div>

      {/* Form */}
      <div className="max-w-5xl mx-auto px-6 py-16">

        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-10">

          <form className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Company Name"
              className="border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
            />

            <input
              type="text"
              placeholder="Contact Person"
              className="border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
            />

            <input
              type="text"
              placeholder="Required Products"
              className="md:col-span-2 border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
            />

            <textarea
              rows="6"
              placeholder="Project Details"
              className="md:col-span-2 border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
            ></textarea>

            <button className="md:col-span-2 bg-blue-700 text-white py-4 rounded-xl hover:bg-blue-800 transition font-semibold">
              Submit Quotation Request
            </button>

          </form>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default Quotation;