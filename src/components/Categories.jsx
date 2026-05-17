import {
  Lightbulb,
  Cable,
  Fan,
  PanelTop,
  ShieldCheck,
  Plug,
} from "lucide-react";

const categories = [
  {
    title: "LED Lights",
    icon: <Lightbulb size={40} />,
  },
  {
    title: "Cables",
    icon: <Cable size={40} />,
  },
  {
    title: "Switches & Sockets",
    icon: <Plug size={40} />,
  },
  {
    title: "Control Panels",
    icon: <PanelTop size={40} />,
  },
  {
    title: "Earthing Materials",
    icon: <ShieldCheck size={40} />,
  },
  {
    title: "Table Fans",
    icon: <Fan size={40} />,
  },
];

function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-900">
          Product Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-14">

          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-10 shadow-md hover:shadow-2xl transition duration-300 text-center cursor-pointer"
            >
              <div className="flex justify-center text-yellow-500 mb-5">
                {category.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white">
                {category.title}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Categories;