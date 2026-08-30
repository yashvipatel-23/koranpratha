import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden bg-[#faf8f5]">

      <div className="mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-[1600px] items-center px-6 py-10 sm:px-8 lg:px-12 xl:px-16">

        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="w-full max-w-[570px]">

              {/* EYEBROW */}
              <div className="mb-6 flex items-center gap-3">
                <div className="h-px w-8 bg-[#c58b86]" />

                <p className="text-[10px] uppercase tracking-[0.38em] text-[#c58b86]">
                  Koranpratha Fine Jewellery
                </p>
              </div>

              {/* HEADING */}
              <h1 className="font-serif text-[52px] leading-[0.94] tracking-[-0.03em] text-[#111111] sm:text-[64px] lg:text-[70px] xl:text-[82px]">

                The art of

                <br />

                <span className="italic font-light text-[#c58b86]">
                  timeless
                </span>

                <br />

                jewellery.

              </h1>

              {/* DESCRIPTION */}
              <p className="mt-8 max-w-[440px] text-[14px] leading-7 text-[#756d69]">
                Discover beautifully crafted pieces designed to
                become part of your most unforgettable moments.
              </p>

              {/* BUTTONS */}
              <div className="mt-9 flex flex-wrap items-center gap-5">

                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-4 bg-[#111111] px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-[#c58b86]"
                >
                  Explore Jewellery

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.4}
                    className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/collections"
                  className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#252525]"
                >
                  View Collections

                  <span className="h-px w-5 bg-[#c58b86] transition-all duration-300 group-hover:w-8" />
                </Link>

              </div>

              {/* BOTTOM DETAIL */}
              <div className="mt-14 flex items-center gap-4">

                <div className="h-px w-14 bg-[#c58b86]" />

                <span className="text-[9px] uppercase tracking-[0.32em] text-[#9b8d88]">
                  Designed to be remembered
                </span>

              </div>

            </div>
          </motion.div>


          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex w-full justify-center lg:justify-end"
          >

            <div className="relative w-full">

              {/* IMAGE */}
              <div className="relative h-[560px] w-full overflow-hidden sm:h-[650px] lg:h-[calc(100vh-125px)] lg:min-h-[680px] lg:max-h-[820px]">

                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=90"
                  alt="Koranpratha fine jewellery"
                  className="h-full w-full object-cover object-center transition-transform duration-[1500ms] hover:scale-[1.04]"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-[#111111]/[0.04]" />

                {/* COLLECTION LABEL */}
                <div className="absolute bottom-7 left-7 bg-[#faf8f5]/95 px-6 py-5 backdrop-blur-sm">

                  <p className="text-[8px] uppercase tracking-[0.35em] text-[#c58b86]">
                    Signature Collection
                  </p>

                  <p className="mt-2 font-serif text-xl text-[#111111]">
                    Timeless Elegance
                  </p>

                </div>

              </div>

              {/* ROSE GOLD FRAME DETAILS */}
              <div className="absolute -bottom-5 -right-5 h-24 w-24 border-b border-r border-[#c58b86]" />

              <div className="absolute -left-4 -top-4 h-16 w-16 border-l border-t border-[#e8d8d5]" />

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Hero;