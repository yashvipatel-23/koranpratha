import { motion } from "framer-motion";
import { ArrowUpRight, Gem, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="min-h-screen bg-[#f3eee7]">

      {/* HERO */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="h-px w-8 bg-[#b89563]" />

              <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
                Our Story
              </p>
            </div>

            <h1 className="font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-[#2b211c] sm:text-6xl lg:text-7xl">
              Jewellery with
              <br />
              <span className="italic font-light text-[#705844]">
                meaning.
              </span>
            </h1>

            <p className="mt-8 max-w-[520px] text-[14px] leading-8 text-[#75685d]">
              Koranpratha was created with one simple belief — jewellery
              should feel personal. Every piece should carry a memory,
              celebrate a moment, or become part of your everyday story.
            </p>

            <p className="mt-5 max-w-[520px] text-[14px] leading-8 text-[#75685d]">
              From delicate everyday pieces to jewellery made for life's
              most important celebrations, we create timeless designs
              with intention and attention to detail.
            </p>

            <Link
              to="/collections"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[#b89563] pb-3 text-[10px] uppercase tracking-[0.2em] text-[#4d4037] transition-colors hover:text-[#9a794e]"
            >
              Explore Collections

              <ArrowUpRight
                size={15}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="h-[520px] overflow-hidden sm:h-[620px] lg:h-[700px]">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1400&q=90"
                alt="Koranpratha jewellery"
                className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 h-24 w-24 border-b border-r border-[#b89563]" />
            <div className="absolute -left-4 -top-4 h-16 w-16 border-l border-t border-[#d0b990]" />
          </motion.div>

        </div>
      </section>


      {/* PHILOSOPHY */}
      <section className="bg-[#2b211c] px-6 py-24 text-[#f3eee7] sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1100px] text-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <p className="text-[10px] uppercase tracking-[0.4em] text-[#b89563]">
              Our Philosophy
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              More than jewellery.
              <br />
              <span className="italic font-light text-[#d6bb91]">
                A part of your story.
              </span>
            </h2>

            <div className="mx-auto my-10 h-px w-16 bg-[#b89563]" />

            <p className="mx-auto max-w-[720px] text-[14px] leading-8 text-[#c7bdb2]">
              We believe the most beautiful jewellery is the jewellery
              that becomes yours. The necklace you wear on your first
              special occasion. The ring that reminds you of someone
              you love. The earrings you reach for every morning.
            </p>

          </motion.div>

        </div>

      </section>


      {/* VALUES */}
      <section className="bg-[#f3eee7] px-6 py-24 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px]">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-[650px] text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
              What We Believe
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#2b211c] sm:text-5xl">
              Created with
              <span className="ml-2 italic font-light text-[#705844]">
                intention.
              </span>
            </h2>
          </motion.div>


          <div className="grid grid-cols-1 border-t border-[#ded3c5] md:grid-cols-3">

            {/* VALUE 1 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-b border-[#ded3c5] px-8 py-12 md:border-r"
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-[#c9b596] text-[#9a794e]">
                <Gem size={20} strokeWidth={1.2} />
              </div>

              <h3 className="font-serif text-2xl text-[#2b211c]">
                Thoughtful Design
              </h3>

              <p className="mt-4 text-[13px] leading-7 text-[#75685d]">
                Every design is created with a balance of elegance,
                simplicity, and timeless beauty.
              </p>
            </motion.div>


            {/* VALUE 2 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border-b border-[#ded3c5] px-8 py-12 md:border-r"
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-[#c9b596] text-[#9a794e]">
                <Heart size={20} strokeWidth={1.2} />
              </div>

              <h3 className="font-serif text-2xl text-[#2b211c]">
                Made for Moments
              </h3>

              <p className="mt-4 text-[13px] leading-7 text-[#75685d]">
                From everyday memories to milestone celebrations,
                our jewellery is designed to become part of yours.
              </p>
            </motion.div>


            {/* VALUE 3 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border-b border-[#ded3c5] px-8 py-12"
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-[#c9b596] text-[#9a794e]">
                <Sparkles size={20} strokeWidth={1.2} />
              </div>

              <h3 className="font-serif text-2xl text-[#2b211c]">
                Timeless Beauty
              </h3>

              <p className="mt-4 text-[13px] leading-7 text-[#75685d]">
                We create pieces that go beyond trends and remain
                beautiful season after season.
              </p>
            </motion.div>

          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="bg-[#e9dfd3] px-6 py-20 sm:px-8 lg:px-12 xl:px-16">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[700px] text-center"
        >

          <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
            Discover Koranpratha
          </p>

          <h2 className="mt-5 font-serif text-4xl text-[#2b211c] sm:text-5xl">
            Find something
            <span className="ml-2 italic font-light text-[#705844]">
              meaningful.
            </span>
          </h2>

          <Link
            to="/shop"
            className="group mt-8 inline-flex items-center gap-4 bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#b89563]"
          >
            Shop Jewellery

            <ArrowUpRight
              size={15}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </motion.div>

      </section>

    </main>
  );
};

export default About;