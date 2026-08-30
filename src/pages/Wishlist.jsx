import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Wishlist = () => {
  const {
    wishlist,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  return (
    <main className="min-h-screen bg-[#f3eee7]">

      {/* HEADER */}
      <section className="border-b border-[#ded3c5] px-6 py-16 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px] text-center">

          <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
            Your Favourites
          </p>

          <h1 className="mt-5 font-serif text-5xl text-[#2b211c] sm:text-6xl">
            Wishlist
          </h1>

          <p className="mt-5 text-[13px] text-[#75685d]">
            {wishlist.length}{" "}
            {wishlist.length === 1
              ? "piece"
              : "pieces"}{" "}
            saved
          </p>

        </div>

      </section>


      {/* EMPTY */}
      {wishlist.length === 0 ? (

        <section className="flex min-h-[55vh] items-center justify-center px-6">

          <div className="text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#cdbda6] text-[#9a794e]">
              <Heart
                size={22}
                strokeWidth={1.2}
              />
            </div>

            <h2 className="mt-7 font-serif text-4xl text-[#2b211c]">
              Nothing saved yet.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-[13px] leading-6 text-[#75685d]">
              Save the pieces you love and come back to
              them whenever you're ready.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
            >
              Explore Jewellery
            </Link>

          </div>

        </section>

      ) : (

        <section className="px-6 py-14 sm:px-8 lg:px-12 xl:px-16">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">

              {wishlist.map((product, index) => (

                <motion.article
                  key={product.id}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group"
                >

                  {/* IMAGE */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#e7ddd0]">

                    <Link
                      to={`/product/${product.id}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>


                    {/* REMOVE */}
                    <button
                      type="button"
                      onClick={() =>
                        removeFromWishlist(
                          product.id
                        )
                      }
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f3eee7]/95 text-[#4d4037] transition hover:bg-[#2b211c] hover:text-white"
                    >
                      <Trash2
                        size={16}
                        strokeWidth={1.3}
                      />
                    </button>


                    {/* ADD TO CART */}
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(product)
                      }
                      className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-3 bg-[#2b211c] py-3.5 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
                    >
                      <ShoppingBag
                        size={15}
                        strokeWidth={1.3}
                      />

                      Add to Cart
                    </button>

                  </div>


                  {/* DETAILS */}
                  <div className="pt-5">

                    <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#9a794e]">
                      {product.category}
                    </p>

                    <div className="flex items-start justify-between gap-4">

                      <Link
                        to={`/product/${product.id}`}
                        className="font-serif text-[18px] leading-6 text-[#2b211c] transition hover:text-[#9a794e]"
                      >
                        {product.name}
                      </Link>

                      <span className="whitespace-nowrap text-[13px] text-[#51463e]">
                        ₹
                        {product.price.toLocaleString(
                          "en-IN"
                        )}
                      </span>

                    </div>

                  </div>

                </motion.article>

              ))}

            </div>


            {/* BACK TO SHOP */}
            <Link
              to="/shop"
              className="group mt-12 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#62564d] transition hover:text-[#9a794e]"
            >
              <ArrowLeft
                size={15}
                className="transition-transform group-hover:-translate-x-1"
              />

              Continue Shopping
            </Link>

          </div>

        </section>

      )}

    </main>
  );
};

export default Wishlist;