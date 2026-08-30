import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const collections = [
  {
    name: "Rings",
    subtitle: "Symbols of forever",
    description:
      "Elegant rings designed to celebrate love, individuality, and meaningful moments.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=90",
  },
  {
    name: "Necklaces",
    subtitle: "Close to your heart",
    description:
      "Delicate necklaces created to add effortless elegance to every look.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=90",
  },
  {
    name: "Earrings",
    subtitle: "A subtle statement",
    description:
      "Beautiful earrings designed to make every moment feel a little more special.",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=90",
  },
  {
    name: "Bracelets",
    subtitle: "Grace around your wrist",
    description:
      "Timeless bracelets that effortlessly complete your everyday jewellery collection.",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=90",
  },
];

const Collections = () => {
  return (
    <main className="min-h-screen bg-[#f3eee7]">

      {/* PAGE INTRO */}
      <section className="px-6 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1500px]">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-[800px] text-center"
          >
            <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
              Explore Koranpratha
            </p>

            <h1 className="font-serif text-5xl leading-tight tracking-[-0.02em] text-[#2b211c] sm:text-6xl lg:text-7xl">
              Collections
            </h1>

            <p className="mx-auto mt-6 max-w-[600px] text-[14px] leading-7 text-[#75685d]">
              Discover jewellery thoughtfully created for every chapter,
              every celebration, and every version of you.
            </p>
          </motion.div>

        </div>
      </section>


      {/* COLLECTIONS */}
      <section className="px-6 pb-24 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px] space-y-6">

          {collections.map((collection, index) => (

            <motion.div
              key={collection.name}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
            >

              <Link
                to="/shop"
                className="group relative block overflow-hidden"
              >

                {/* IMAGE */}
                <div className="relative h-[420px] overflow-hidden sm:h-[500px] lg:h-[580px]">

                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="h-full w-full object-cover object-center transition-transform duration-[1200ms] group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#2b211c]/70 via-[#2b211c]/25 to-transparent" />

                  {/* CONTENT */}
                  <div className="absolute inset-0 flex items-center">

                    <div className="max-w-[550px] px-7 sm:px-12 lg:px-16">

                      <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-[#d6bb91]">
                        {collection.subtitle}
                      </p>

                      <h2 className="font-serif text-5xl text-white sm:text-6xl lg:text-7xl">
                        {collection.name}
                      </h2>

                      <p className="mt-5 max-w-[430px] text-[13px] leading-7 text-white/75">
                        {collection.description}
                      </p>

                      <div className="mt-8 inline-flex items-center gap-4 border-b border-[#d6bb91] pb-2 text-[10px] uppercase tracking-[0.2em] text-white">
                        Explore Collection

                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.3}
                          className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </div>

                    </div>

                  </div>

                  {/* CORNER DETAIL */}
                  <div className="absolute bottom-6 right-6 h-16 w-16 border-b border-r border-[#d6bb91] opacity-70 sm:bottom-8 sm:right-8" />

                </div>

              </Link>

            </motion.div>

          ))}

        </div>

      </section>


      {/* BOTTOM CTA */}
      <section className="border-t border-[#ded3c5] bg-[#e9dfd3] px-6 py-20 sm:px-8 lg:px-12 xl:px-16">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[700px] text-center"
        >

          <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
            Find Your Piece
          </p>

          <h2 className="mt-5 font-serif text-4xl text-[#2b211c] sm:text-5xl">
            Something beautiful
            <span className="ml-2 italic font-light text-[#705844]">
              awaits.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[500px] text-[14px] leading-7 text-[#75685d]">
            Explore the complete Koranpratha jewellery collection and
            discover a piece made for your story.
          </p>

          <Link
            to="/shop"
            className="group mt-8 inline-flex items-center gap-4 bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#b89563]"
          >
            Shop All Jewellery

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

export default Collections;