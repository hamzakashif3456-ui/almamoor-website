import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-14">

        {/* Company */}
        <div>

          <h2 className="text-4xl font-extrabold text-yellow-400">
            AL MAMOOR
          </h2>

          <p className="text-slate-400 mt-6 leading-8">
            Trusted supplier of premium electrical and hardware
            products in Abu Dhabi serving residential,
            commercial, and industrial projects.
          </p>

        </div>

        {/* Quick Links */}
        <div>

          <h3 className="text-2xl font-bold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-slate-400">

            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Contact</li>
            <li>Help Center</li>

          </ul>

        </div>

        {/* Products */}
        <div>

          <h3 className="text-2xl font-bold mb-6">
            Product Categories
          </h3>

          <ul className="space-y-4 text-slate-400">

            <li>LED Panel Lights</li>
            <li>Switches & Sockets</li>
            <li>Outdoor Lights</li>
            <li>Cables & Accessories</li>
            <li>Control Panels</li>

          </ul>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-2xl font-bold mb-6">
            Contact Info
          </h3>

          <div className="space-y-5 text-slate-400">

            <div className="flex gap-4">

              <MapPin className="text-yellow-400" />

              <p>
                Musaffah M/9 - Abu Dhabi - UAE
              </p>

            </div>

            <div className="flex gap-4">

              <Phone className="text-yellow-400" />

              <p>
                +971 56 346 4549
              </p>

            </div>

            <div className="flex gap-4">

              <Mail className="text-yellow-400" />

              <p>
                almamooruae@gmail.com
              </p>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-slate-800 mt-16 pt-8 text-center text-slate-500">

        © 2026 Al Mamoor Electrical & Hardware LLC.
        All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;