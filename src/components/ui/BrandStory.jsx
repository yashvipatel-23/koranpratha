import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const BrandStory = () => {
  return (
    <section className="overflow-hidden bg-[#111111] px-6 py-24 text-[#faf8f5] sm:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto w-full max-w-[1500px]">

        <div className="grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[600px]"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=90"
                alt="Koranpratha jewellery"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            {/* ROSE GOLD DECORATIVE BORDER */}
            <div className="absolute -bottom-5 -left-5 h-20 w-20 border-b border-l border-[#c58b86]" />

            <div className="absolute -right-4 -top-4 h-12 w-12 border-r border-t border-[#e8d8d5]" />
          </motion.div>


          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >

            <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-[#c58b86]">
              The Koranpratha Story
            </p>

            <h2 className="max-w-[700px] font-serif text-4xl leading-[1.08] text-[#faf8f5] sm:text-5xl lg:text-6xl xl:text-7xl">

              Jewellery isn't simply

              <span className="italic font-light text-[#e8d8d5]">
                {" "}something you wear.
              </span>

            </h2>

            <div className="my-10 h-px w-20 bg-[#c58b86]" />

            <p className="max-w-[560px] text-[15px] leading-8 text-[#c9c1bd]">
              At Koranpratha, we believe every piece carries a story.
              Our collections are thoughtfully designed for the moments
              you want to remember, the people you love, and the person
              you are becoming.
            </p>

            <p className="mt-5 max-w-[560px] text-[15px] leading-8 text-[#c9c1bd]">
              From delicate everyday essentials to pieces made for
              unforgettable occasions, every detail is created with
              intention, elegance, and timeless beauty.
            </p>

            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-4 border-b border-[#c58b86] pb-3 text-[10px] uppercase tracking-[0.2em] text-[#faf8f5] transition-colors hover:text-[#c58b86]"
            >
              Discover Our Story

              <ArrowUpRight
                size={16}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BrandStory;