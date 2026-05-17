function Reviews() {

  const reviews = [
    {
      name: "Ahmed Construction LLC",
      review:
        "Excellent electrical products and very professional service.",
    },

    {
      name: "Emirates Technical Services",
      review:
        "Reliable supplier with high-quality products and fast delivery.",
    },

    {
      name: "Al Noor Interiors",
      review:
        "Best place for switches, cables, and lighting solutions.",
    },
  ];

  return (
    <section className="py-24 bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="text-yellow-400 uppercase tracking-[5px]">
            Customer Reviews
          </p>

          <h2 className="text-5xl font-extrabold mt-5">
            What Clients Say
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (

            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-10"
            >

              <h3 className="text-2xl font-bold">
                {review.name}
              </h3>

              <p className="text-slate-400 leading-8 mt-6">
                "{review.review}"
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Reviews;