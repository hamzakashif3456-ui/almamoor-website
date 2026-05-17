import { Link } from "react-router-dom";
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
} from "lucide-react";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-8 hidden md:block">

        <h1 className="text-3xl font-extrabold text-yellow-400">
          Admin Panel
        </h1>

        <p className="text-slate-400 mt-2">
          Al Mamoor LLC
        </p>

        {/* Menu */}
        <ul className="mt-14 space-y-6">

          <li className="bg-yellow-400 text-black px-5 py-4 rounded-2xl font-bold cursor-pointer">
            Dashboard
          </li>

          <li className="hover:bg-slate-800 px-5 py-4 rounded-2xl cursor-pointer transition">
            Products
          </li>

          <li className="hover:bg-slate-800 px-5 py-4 rounded-2xl cursor-pointer transition">
            Orders
          </li>

          <li className="hover:bg-slate-800 px-5 py-4 rounded-2xl cursor-pointer transition">
            Customers
          </li>

          <li className="hover:bg-slate-800 px-5 py-4 rounded-2xl cursor-pointer transition">
            Analytics
          </li>

        </ul>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12">

        {/* Heading */}
        <div className="flex items-center justify-between">

          <div>

            <p className="text-yellow-400 uppercase tracking-[5px]">
              Admin Dashboard
            </p>

            <h1 className="text-5xl font-extrabold mt-4">
              Store Overview
            </h1>

          </div>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {/* Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="bg-yellow-400 text-black w-fit p-4 rounded-2xl">
              <Package size={28} />
            </div>

            <h2 className="text-5xl font-extrabold mt-6">
              24
            </h2>

            <p className="text-slate-400 mt-3">
              Total Products
            </p>

          </div>

          {/* Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="bg-yellow-400 text-black w-fit p-4 rounded-2xl">
              <ShoppingCart size={28} />
            </div>

            <h2 className="text-5xl font-extrabold mt-6">
              18
            </h2>

            <p className="text-slate-400 mt-3">
              Total Orders
            </p>

          </div>

          {/* Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="bg-yellow-400 text-black w-fit p-4 rounded-2xl">
              <Users size={28} />
            </div>

            <h2 className="text-5xl font-extrabold mt-6">
              12
            </h2>

            <p className="text-slate-400 mt-3">
              Customers
            </p>

          </div>

          {/* Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="bg-yellow-400 text-black w-fit p-4 rounded-2xl">
              <DollarSign size={28} />
            </div>

            <h2 className="text-5xl font-extrabold mt-6">
              AED 8K
            </h2>

            <p className="text-slate-400 mt-3">
              Revenue
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;