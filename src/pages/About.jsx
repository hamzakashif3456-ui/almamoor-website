import Footer from "../components/Footer";

function About() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Hero Section */}
      <div className="bg-[#0A2540] text-white px-6 py-24 border-b border-slate-200">

        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="mb-20">

            <p className="text-blue-200 uppercase tracking-[5px] text-sm">
              About Our Company
            </p>

            <h1 className="text-5xl md:text-6xl font-extrabold mt-5 leading-tight">
              Al Mamoor Electrical <br />
              & Hardware L.L.C
            </h1>

            <p className="text-slate-300 text-lg leading-8 mt-8 max-w-4xl">
              Welcome to Al Mamoor Electrical and Hardware L.L.C,
              your trusted partner for premium electrical and hardware
              solutions in Abu Dhabi. With a strong commitment to
              quality, reliability, and customer satisfaction,
              we have established ourselves as a dependable supplier
              serving residential, commercial, and industrial sectors.
            </p>

            <p className="text-slate-300 text-lg leading-8 mt-6 max-w-4xl">
              Our extensive product portfolio includes LED lighting,
              outdoor lights, switches and sockets, cables and accessories,
              earthing materials, control panels, table fans, and
              a wide range of electrical and hardware products tailored
              to meet the evolving needs of modern projects.
            </p>

          </div>

        </div>

      </div>

      {/* Content */}
      <div className="px-6 py-20">

        <div className="max-w-6xl mx-auto">

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-10">

            {/* Mission */}
            <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition duration-300">

              <h2 className="text-3xl font-bold text-[#0A2540]">
                Our Mission
              </h2>

              <p className="text-slate-600 text-lg leading-8 mt-6">
                Our mission is to provide high-quality electrical and
                hardware products that consistently exceed customer
                expectations while building long-term relationships
                founded on trust, integrity, reliability, and
                exceptional service.
              </p>

            </div>

            {/* Vision */}
            <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition duration-300">

              <h2 className="text-3xl font-bold text-[#0A2540]">
                Our Vision
              </h2>

              <p className="text-slate-600 text-lg leading-8 mt-6">
                Our vision is to become a leading provider of electrical
                and hardware solutions across the region, recognized
                for innovation, service excellence, premium products,
                and our commitment to supporting successful projects
                of every scale.
              </p>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default About;