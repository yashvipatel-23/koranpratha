import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const collections = [
  {
    name: "Rings",
    description: "Delicate pieces made to be treasured.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Necklaces",
    description: "Elegant details for every occasion.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Earrings",
    description: "A subtle statement of your style.",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Bracelets",
    description: "Timeless accents for everyday elegance.",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
  },
];

const FeaturedCollections = () => {
  return (
    <section className="bg-[#faf8f5] px-6 py-24 sm:px-8 lg:px-12 xl:px-16">

      <div className="mx-auto w-full max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#c58b86]">
              Discover Your Style
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#111111] sm:text-5xl lg:text-6xl">
              Featured
              <span className="ml-2 italic font-light text-[#c58b86]">
                Collections
              </span>
            </h2>
          </div>

          <Link
            to="/collections"
            className="group flex w-fit items-center gap-3 border-b border-[#c58b86] pb-2 text-[10px] uppercase tracking-[0.18em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            View All Collections

            <ArrowUpRight
              size={15}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </motion.div>

        {/* COLLECTION GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {collections.map((collection, index) => (

            <motion.div
              key={collection.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >

              <Link
                to="/collections"
                className="group block"
              >

                {/* IMAGE */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#e8d8d5]">

                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Rose gold corner */}
                  <div className="absolute right-5 top-5 h-8 w-8 border-r border-t border-[#c58b86] opacity-0 transition-all duration-500 group-hover:opacity-100" />

                  {/* Explore */}
                  <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#faf8f5] text-[#111111] opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight size={17} strokeWidth={1.3} />
                  </div>

                  {/* Name */}
                  <div className="absolute bottom-5 left-5">
                    <p className="font-serif text-2xl text-white">
                      {collection.name}
                    </p>
                  </div>

                </div>

                {/* DESCRIPTION */}
                <div className="border-b border-[#e3dcd6] py-4">
                  <p className="text-[12px] leading-5 text-[#756d69]">
                    {collection.description}
                  </p>
                </div>

              </Link>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default FeaturedCollections;