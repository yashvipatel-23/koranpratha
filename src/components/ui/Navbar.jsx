import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
} from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e8e1dc] bg-[#faf8f5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-full items-center justify-between px-6 sm:px-8 lg:px-12 xl:px-16">

        {/* LOGO */}
        <Link
          to="/"
          className="font-serif text-[21px] tracking-[0.28em] text-[#111111] transition-colors duration-300 hover:text-[#c58b86]"
        >
          KORANPRATHA
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden items-center gap-10 lg:flex">
          <Link
            to="/"
            className="text-[11px] uppercase tracking-[0.16em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-[11px] uppercase tracking-[0.16em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            Shop
          </Link>

          <Link
            to="/collections"
            className="text-[11px] uppercase tracking-[0.16em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            Collections
          </Link>

          <Link
            to="/about"
            className="text-[11px] uppercase tracking-[0.16em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="text-[11px] uppercase tracking-[0.16em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            Contact
          </Link>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4 sm:gap-5">

          <button
            type="button"
            aria-label="Search"
            className="text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            <Search size={18} strokeWidth={1.3} />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            <Heart size={18} strokeWidth={1.3} />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            <ShoppingBag size={19} strokeWidth={1.3} />

            <span className="absolute -right-2 -top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#c58b86] px-1 text-[8px] text-white">
              0
            </span>
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            className="text-[#252525] transition-colors hover:text-[#c58b86] lg:hidden"
          >
            <Menu size={21} strokeWidth={1.3} />
          </button>

        </div>

      </div>
    </header>
  );
};

export default Navbar;