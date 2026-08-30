import { motion } from "framer-motion";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Celeste Pearl Necklace",
    category: "Necklaces",
    price: "₹4,999",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Élan Gold Ring",
    category: "Rings",
    price: "₹2,499",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Luna Drop Earrings",
    category: "Earrings",
    price: "₹3,299",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Aurelia Bracelet",
    category: "Bracelets",
    price: "₹2,899",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
  },
];

const Bestsellers = () => {
  return (
    <section className="bg-[#f1e9e6] px-6 py-24 sm:px-8 lg:px-12 xl:px-16">

      <div className="mx-auto w-full max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#c58b86]">
              Most Loved
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#111111] sm:text-5xl lg:text-6xl">
              Our
              <span className="ml-2 italic font-light text-[#c58b86]">
                Bestsellers
              </span>
            </h2>
          </div>

          <Link
            to="/shop"
            className="group flex w-fit items-center gap-3 border-b border-[#c58b86] pb-2 text-[10px] uppercase tracking-[0.18em] text-[#252525] transition-colors hover:text-[#c58b86]"
          >
            Shop All Jewellery

            <ArrowUpRight
              size={15}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </motion.div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">

          {products.map((product, index) => (

            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group"
            >

              {/* IMAGE */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e8d8d5]">

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                {/* WISHLIST */}
                <button
                  type="button"
                  aria-label={`Add ${product.name} to wishlist`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#faf8f5]/95 text-[#252525] opacity-0 shadow-sm transition-all duration-300 hover:bg-[#c58b86] hover:text-white group-hover:opacity-100"
                >
                  <Heart size={17} strokeWidth={1.3} />
                </button>

                {/* QUICK ADD */}
                <button
                  type="button"
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-3 bg-[#111111] py-3.5 text-[10px] uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-300 hover:bg-[#c58b86] group-hover:opacity-100"
                >
                  <ShoppingBag size={15} strokeWidth={1.3} />
                  Add to Cart
                </button>

              </div>

              {/* PRODUCT DETAILS */}
              <div className="border-b border-[#ddd4cf] py-5">

                <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#c58b86]">
                  {product.category}
                </p>

                <div className="flex items-start justify-between gap-4">

                  <Link
                    to={`/product/${product.id}`}
                    className="font-serif text-[19px] text-[#111111] transition-colors hover:text-[#c58b86]"
                  >
                    {product.name}
                  </Link>

                  <span className="whitespace-nowrap text-[13px] text-[#514b48]">
                    {product.price}
                  </span>

                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Bestsellers;