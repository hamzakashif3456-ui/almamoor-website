function QuotationForm() {
  return (
    <section className="py-24 bg-slate-950 text-white">

      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

          <div className="text-center mb-12">

            <p className="text-yellow-400 uppercase tracking-[5px]">
              Business Inquiry
            </p>

            <h2 className="text-5xl font-extrabold mt-5">
              Request A Quotation
            </h2>

          </div>

          <form className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Company Name"
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              type="text"
              placeholder="Required Products"
              className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <textarea
              rows="5"
              placeholder="Project Details"
              className="md:col-span-2 bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            ></textarea>

            <button className="md:col-span-2 bg-yellow-400 text-black py-4 rounded-2xl font-bold hover:scale-105 transition duration-300">
              Submit Quotation Request
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default QuotationForm;