import Footer from "../components/Footer";

function Contact() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Hero */}
      <div className="bg-[#0A2540] text-white py-20 border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-blue-200 uppercase tracking-[5px] text-sm">
            Contact Us
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold mt-5">
            Get In Touch
          </h1>

          <p className="text-slate-300 text-lg leading-8 mt-6 max-w-3xl">
            Contact Al Mamoor Electrical & Hardware LLC
            for product inquiries, quotations,
            and professional electrical solutions.
          </p>

        </div>

      </div>

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-8">

          {/* Info */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

            <h2 className="text-3xl font-bold mb-8 text-[#0A2540]">
              Contact Information
            </h2>

            <div className="space-y-7 text-slate-600">

              <div>

                <p className="font-bold text-[#0A2540] text-lg">
                  Address
                </p>

                <p className="mt-2 leading-7">
                  Musaffah M/9 <br />
                  Abu Dhabi <br />
                  United Arab Emirates
                </p>

              </div>

              <div>

                <p className="font-bold text-[#0A2540] text-lg">
                  Phone
                </p>

                <p className="mt-2">
                  +971 56 346 4549
                </p>

              </div>

              <div>

                <p className="font-bold text-[#0A2540] text-lg">
                  Email
                </p>

                <p className="mt-2">
                  almamooruae@gmail.com
                </p>

              </div>

            </div>

          </div>

          {/* Form */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">

            <h2 className="text-3xl font-bold mb-8 text-[#0A2540]">
              Send Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-blue-700"
              ></textarea>

              <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl transition font-semibold">
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default Contact;