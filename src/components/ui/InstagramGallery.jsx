import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85",
    alt: "Koranpratha necklace",
  },
  {
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    alt: "Koranpratha ring",
  },
  {
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
    alt: "Koranpratha earrings",
  },
  {
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    alt: "Koranpratha bracelet",
  },
  {
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
    alt: "Koranpratha jewellery",
  },
];

const InstagramGallery = () => {
  return (
    <section className="bg-[#faf8f5] px-6 py-24 sm:px-8 lg:px-12 xl:px-16">

      <div className="mx-auto w-full max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-center text-center"
        >

          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#c58b86] text-[#c58b86]">
            <FaInstagram size={18} />
          </div>

          <p className="text-[10px] uppercase tracking-[0.4em] text-[#c58b86]">
            Follow Our Journey
          </p>

          <h2 className="mt-4 font-serif text-4xl text-[#111111] sm:text-5xl lg:text-6xl">
            @koranpratha
          </h2>

          <p className="mt-5 max-w-[500px] text-[14px] leading-7 text-[#756d69]">
            Discover jewellery, styling inspiration, and moments
            from the world of Koranpratha.
          </p>

        </motion.div>


        {/* GALLERY */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

          {/* IMAGE 1 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative col-span-2 row-span-2 aspect-square overflow-hidden md:col-span-2 md:aspect-auto"
          >

            <img
              src={gallery[0].image}
              alt={gallery[0].alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/30">

              <FaInstagram
                size={26}
                className="text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

            </div>

          </motion.div>


          {/* IMAGE 2 */}
          <GalleryImage image={gallery[1]} delay={0.1} />

          {/* IMAGE 3 */}
          <GalleryImage image={gallery[2]} delay={0.2} />

          {/* IMAGE 4 */}
          <GalleryImage image={gallery[3]} delay={0.3} />

          {/* IMAGE 5 */}
          <GalleryImage image={gallery[4]} delay={0.4} />

        </div>


        {/* FOLLOW BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex justify-center"
        >

          <a
            href="#"
            className="group inline-flex items-center gap-4 border border-[#c58b86] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-[#252525] transition-all duration-300 hover:bg-[#111111] hover:text-white"
          >
            Follow @koranpratha

            <ArrowUpRight
              size={15}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </a>

        </motion.div>

      </div>
    </section>
  );
};


const GalleryImage = ({ image, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay,
      }}
      className="group relative aspect-square overflow-hidden"
    >

      <img
        src={image.image}
        alt={image.alt}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/30">

        <FaInstagram
          size={22}
          className="text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

      </div>

    </motion.div>
  );
};

export default InstagramGallery;