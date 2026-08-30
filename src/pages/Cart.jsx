import { motion } from "framer-motion";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const subtotal = cartTotal;

  const shipping =
    subtotal === 0 || subtotal >= 5000 ? 0 : 199;

  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-[#f3eee7]">

      {/* HEADER */}
      <section className="border-b border-[#ded3c5] px-6 py-16 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px]">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
              Your Selection
            </p>

            <h1 className="mt-5 font-serif text-5xl text-[#2b211c] sm:text-6xl">
              Your Cart
            </h1>

            <p className="mt-5 text-[13px] text-[#75685d]">
              {cart.length}{" "}
              {cart.length === 1 ? "item" : "items"} in your cart
            </p>

          </motion.div>

        </div>

      </section>


      {/* EMPTY CART */}
      {cart.length === 0 ? (

        <section className="flex min-h-[55vh] items-center justify-center px-6">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#cdbda6] text-[#9a794e]">
              <ShoppingBag
                size={22}
                strokeWidth={1.2}
              />
            </div>

            <h2 className="mt-7 font-serif text-4xl text-[#2b211c]">
              Your cart is empty.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-[13px] leading-6 text-[#75685d]">
              Discover something beautiful from the
              Koranpratha collection.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
            >
              Explore Jewellery
            </Link>

          </motion.div>

        </section>

      ) : (

        /* CART CONTENT */
        <section className="px-6 py-14 sm:px-8 lg:px-12 xl:px-16">

          <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1fr_380px]">

            {/* ITEMS */}
            <div>

              <div className="border-t border-[#d8ccbd]">

                {cart.map((item, index) => (

                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="flex flex-col gap-6 border-b border-[#d8ccbd] py-7 sm:flex-row"
                  >

                    {/* IMAGE */}
                    <Link
                      to={`/product/${item.id}`}
                      className="h-[180px] w-full shrink-0 overflow-hidden bg-[#e5dbcf] sm:h-[190px] sm:w-[155px]"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />

                    </Link>


                    {/* DETAILS */}
                    <div className="flex flex-1 flex-col justify-between">

                      <div>

                        <p className="text-[9px] uppercase tracking-[0.25em] text-[#9a794e]">
                          {item.category}
                        </p>

                        <Link
                          to={`/product/${item.id}`}
                          className="mt-2 block font-serif text-2xl text-[#2b211c] transition hover:text-[#9a794e]"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-3 text-[13px] text-[#62564d]">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>

                      </div>


                      {/* QUANTITY + REMOVE */}
                      <div className="mt-6 flex items-center justify-between">

                        {/* QUANTITY */}
                        <div className="flex h-10 items-center border border-[#cfc1b1]">

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1
                              )
                            }
                            className="flex h-full w-10 items-center justify-center text-[#5e5147] transition hover:text-[#b89563]"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="w-8 text-center text-[12px]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1
                              )
                            }
                            className="flex h-full w-10 items-center justify-center text-[#5e5147] transition hover:text-[#b89563]"
                          >
                            <Plus size={14} />
                          </button>

                        </div>


                        {/* REMOVE */}
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          className="flex items-center gap-2 text-[9px] uppercase tracking-[0.15em] text-[#8b7b6c] transition hover:text-[#9a794e]"
                        >

                          <Trash2
                            size={14}
                            strokeWidth={1.3}
                          />

                          Remove

                        </button>

                      </div>

                    </div>


                    {/* ITEM TOTAL */}
                    <div className="text-left sm:text-right">

                      <p className="text-[13px] text-[#40352e]">
                        ₹
                        {(
                          item.price * item.quantity
                        ).toLocaleString("en-IN")}
                      </p>

                    </div>

                  </motion.div>

                ))}

              </div>


              {/* CONTINUE SHOPPING */}
              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#62564d] transition hover:text-[#9a794e]"
              >

                <ArrowLeft
                  size={15}
                  className="transition-transform group-hover:-translate-x-1"
                />

                Continue Shopping

              </Link>

            </div>


            {/* ORDER SUMMARY */}
            <aside className="h-fit bg-[#e9dfd3] p-7 sm:p-8">

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#9a794e]">
                Order Summary
              </p>

              <h2 className="mt-4 font-serif text-3xl text-[#2b211c]">
                Your Order
              </h2>


              <div className="my-7 h-px bg-[#d1c3b3]" />


              {/* SUBTOTAL */}
              <div className="space-y-5 text-[13px]">

                <div className="flex justify-between">

                  <span className="text-[#75685d]">
                    Subtotal
                  </span>

                  <span className="text-[#40352e]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>

                </div>


                {/* SHIPPING */}
                <div className="flex justify-between">

                  <span className="text-[#75685d]">
                    Shipping
                  </span>

                  <span className="text-[#40352e]">
                    {shipping === 0
                      ? "Free"
                      : `₹${shipping}`}
                  </span>

                </div>

              </div>


              <div className="my-7 h-px bg-[#d1c3b3]" />


              {/* TOTAL */}
              <div className="flex items-center justify-between">

                <span className="font-serif text-xl text-[#2b211c]">
                  Total
                </span>

                <span className="text-lg text-[#2b211c]">
                  ₹{total.toLocaleString("en-IN")}
                </span>

              </div>


              <p className="mt-4 text-[10px] leading-5 text-[#817469]">
                Complimentary shipping on orders above ₹5,000.
              </p>


              {/* CHECKOUT */}
              <Link
                to="/checkout"
                className="mt-7 flex h-14 w-full items-center justify-center bg-[#2b211c] text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
              >
                Proceed to Checkout
              </Link>

            </aside>

          </div>

        </section>

      )}

    </main>
  );
};

export default Cart;