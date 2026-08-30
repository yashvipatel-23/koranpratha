import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-[#faf8f5]">

      {/* MAIN FOOTER */}
      <div className="px-6 py-20 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto w-full max-w-[1500px]">

          <div className="grid grid-cols-1 gap-14 border-b border-[#33302f] pb-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">

            {/* BRAND */}
            <div>

              <Link
                to="/"
                className="font-serif text-2xl tracking-[0.3em] transition-colors hover:text-[#c58b86]"
              >
                KORANPRATHA
              </Link>

              <p className="mt-7 max-w-[360px] text-[13px] leading-7 text-[#aaa3a0]">
                Timeless jewellery designed to celebrate your
                individuality, your moments, and your story.
              </p>

              {/* SOCIAL */}
              <div className="mt-8 flex items-center gap-3">

                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#46413f] transition-all duration-300 hover:border-[#c58b86] hover:bg-[#c58b86]"
                >
                  <FaInstagram size={15} />
                </a>

                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#46413f] transition-all duration-300 hover:border-[#c58b86] hover:bg-[#c58b86]"
                >
                  <FaFacebookF size={13} />
                </a>

                <a
                  href="#"
                  aria-label="Pinterest"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#46413f] transition-all duration-300 hover:border-[#c58b86] hover:bg-[#c58b86]"
                >
                  <FaPinterestP size={14} />
                </a>

              </div>

            </div>


            {/* SHOP */}
            <div>

              <h3 className="mb-7 text-[10px] uppercase tracking-[0.3em] text-[#c58b86]">
                Shop
              </h3>

              <div className="flex flex-col gap-4">

                <Link
                  to="/shop"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  All Jewellery
                </Link>

                <Link
                  to="/collections"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Rings
                </Link>

                <Link
                  to="/collections"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Necklaces
                </Link>

                <Link
                  to="/collections"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Earrings
                </Link>

                <Link
                  to="/collections"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Bracelets
                </Link>

              </div>

            </div>


            {/* INFORMATION */}
            <div>

              <h3 className="mb-7 text-[10px] uppercase tracking-[0.3em] text-[#c58b86]">
                Information
              </h3>

              <div className="flex flex-col gap-4">

                <Link
                  to="/about"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Our Story
                </Link>

                <Link
                  to="/contact"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Contact
                </Link>

                <Link
                  to="/shipping"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Shipping & Delivery
                </Link>

                <Link
                  to="/returns"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Returns & Exchanges
                </Link>

                <Link
                  to="/privacy"
                  className="w-fit text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                >
                  Privacy Policy
                </Link>

              </div>

            </div>


            {/* CONTACT */}
            <div>

              <h3 className="mb-7 text-[10px] uppercase tracking-[0.3em] text-[#c58b86]">
                Get in Touch
              </h3>

              <div className="flex flex-col gap-5">

                <div className="flex gap-4">

                  <Mail
                    size={17}
                    strokeWidth={1.2}
                    className="mt-1 shrink-0 text-[#c58b86]"
                  />

                  <a
                    href="mailto:hello@koranpratha.com"
                    className="text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                  >
                    hello@koranpratha.com
                  </a>

                </div>

                <div className="flex gap-4">

                  <Phone
                    size={17}
                    strokeWidth={1.2}
                    className="mt-1 shrink-0 text-[#c58b86]"
                  />

                  <a
                    href="tel:+919999999999"
                    className="text-[13px] text-[#aaa3a0] transition-colors hover:text-[#faf8f5]"
                  >
                    +91 99999 99999
                  </a>

                </div>

                <div className="flex gap-4">

                  <MapPin
                    size={17}
                    strokeWidth={1.2}
                    className="mt-1 shrink-0 text-[#c58b86]"
                  />

                  <p className="text-[13px] leading-6 text-[#aaa3a0]">
                    Gujarat, India
                  </p>

                </div>

              </div>

              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-3 border-b border-[#c58b86] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#faf8f5] transition-colors hover:text-[#c58b86]"
              >
                Contact Us

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.3}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

            </div>

          </div>


          {/* BOTTOM */}
          <div className="flex flex-col gap-5 pt-7 text-[10px] text-[#68615e] sm:flex-row sm:items-center sm:justify-between">

            <p>
              © {new Date().getFullYear()} Koranpratha. All rights reserved.
            </p>

            <p className="tracking-wide">
              Crafted with intention.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;