import {
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  useContext,
  useEffect,
  useState,
} from "react";

import { CartContext } from "../context/CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const location = useLocation();

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  // Navbar becomes white ONLY after scrolling
  const isWhiteNavbar = scrolled;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isWhiteNavbar
          ? "bg-white border-slate-200 shadow-md"
          : "bg-[#0A2540] border-blue-900"
      }`}
    >

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">

          <div>

            <h1
              className={`text-2xl md:text-3xl font-extrabold tracking-wide ${
                isWhiteNavbar
                  ? "text-[#0A2540]"
                  : "text-white"
              }`}
            >
              AL MAMOOR
            </h1>

            <p
              className={`text-[10px] md:text-xs tracking-[3px] uppercase mt-1 ${
                isWhiteNavbar
                  ? "text-slate-500"
                  : "text-slate-300"
              }`}
            >
              Electrical & Hardware LLC
            </p>

          </div>

        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-[15px] font-medium">

          <Link to="/">
            <li
              className={`transition ${
                isWhiteNavbar
                  ? "text-slate-700 hover:text-blue-700"
                  : "text-white hover:text-blue-200"
              }`}
            >
              Home
            </li>
          </Link>

          <Link to="/products">
            <li
              className={`transition ${
                isWhiteNavbar
                  ? "text-slate-700 hover:text-blue-700"
                  : "text-white hover:text-blue-200"
              }`}
            >
              Products
            </li>
          </Link>

          <Link to="/about">
            <li
              className={`transition ${
                isWhiteNavbar
                  ? "text-slate-700 hover:text-blue-700"
                  : "text-white hover:text-blue-200"
              }`}
            >
              About
            </li>
          </Link>

          <Link to="/contact">
            <li
              className={`transition ${
                isWhiteNavbar
                  ? "text-slate-700 hover:text-blue-700"
                  : "text-white hover:text-blue-200"
              }`}
            >
              Contact
            </li>
          </Link>

          <Link to="/quotation">
            <li
              className={`transition ${
                isWhiteNavbar
                  ? "text-slate-700 hover:text-blue-700"
                  : "text-white hover:text-blue-200"
              }`}
            >
              Quotation
            </li>
          </Link>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Cart */}
          <Link to="/cart">

            <div
              className={`relative p-3 rounded-full transition duration-300 ${
                isWhiteNavbar
                  ? "bg-slate-100 hover:bg-blue-700 hover:text-white"
                  : "bg-blue-800 hover:bg-white hover:text-blue-900"
              }`}
            >

              <ShoppingCart
                className={`w-5 h-5 ${
                  isWhiteNavbar
                    ? "text-slate-700"
                    : "text-white"
                }`}
              />

              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">

                {
                  cart.reduce(
                    (total, item) =>
                      total + item.quantity,
                    0
                  )
                }

              </span>

            </div>

          </Link>

          {/* Mobile Button */}
          <button
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            className={`lg:hidden p-3 rounded-xl ${
              isWhiteNavbar
                ? "bg-slate-100"
                : "bg-blue-800"
            }`}
          >

            {mobileMenu ? (
              <X
                className={
                  isWhiteNavbar
                    ? "text-slate-700"
                    : "text-white"
                }
              />
            ) : (
              <Menu
                className={
                  isWhiteNavbar
                    ? "text-slate-700"
                    : "text-white"
                }
              />
            )}

          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenu && (

        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-6 shadow-xl">

          <ul className="space-y-5 text-base font-medium">

            <Link to="/">
              <li
                onClick={() =>
                  setMobileMenu(false)
                }
                className="text-slate-700 hover:text-blue-700"
              >
                Home
              </li>
            </Link>

            <Link to="/products">
              <li
                onClick={() =>
                  setMobileMenu(false)
                }
                className="text-slate-700 hover:text-blue-700"
              >
                Products
              </li>
            </Link>

            <Link to="/about">
              <li
                onClick={() =>
                  setMobileMenu(false)
                }
                className="text-slate-700 hover:text-blue-700"
              >
                About
              </li>
            </Link>

            <Link to="/contact">
              <li
                onClick={() =>
                  setMobileMenu(false)
                }
                className="text-slate-700 hover:text-blue-700"
              >
                Contact
              </li>
            </Link>

            <Link to="/quotation">
              <li
                onClick={() =>
                  setMobileMenu(false)
                }
                className="text-slate-700 hover:text-blue-700"
              >
                Quotation
              </li>
            </Link>

          </ul>

        </div>
      )}

    </nav>
  );
}

export default Navbar;