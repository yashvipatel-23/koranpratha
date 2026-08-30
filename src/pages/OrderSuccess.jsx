import { motion } from "framer-motion";
import {
  Check,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3eee7] px-6 py-20">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-[650px] text-center"
      >

        {/* SUCCESS ICON */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#b89563] text-[#9a794e]"
        >
          <Check
            size={30}
            strokeWidth={1.2}
          />
        </motion.div>


        {/* LABEL */}
        <p className="mt-8 text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
          Koranpratha
        </p>


        {/* TITLE */}
        <h1 className="mt-5 font-serif text-5xl leading-tight text-[#2b211c] sm:text-6xl">
          Thank You
          <span className="italic font-light">
            {" "}for your order.
          </span>
        </h1>


        {/* MESSAGE */}
        <p className="mx-auto mt-7 max-w-[520px] text-[14px] leading-7 text-[#75685d]">
          Your order has been placed successfully.
          We're preparing your beautiful Koranpratha
          pieces and will have them on their way to you soon.
        </p>


        {/* ORDER CARD */}
        <div className="mx-auto mt-10 max-w-[500px] border border-[#d5c7b7] bg-[#e9dfd3] p-7">

          <div className="flex items-center justify-center gap-3">

            <ShoppingBag
              size={18}
              strokeWidth={1.2}
              className="text-[#9a794e]"
            />

            <p className="text-[10px] uppercase tracking-[0.2em] text-[#62564d]">
              Order Confirmed
            </p>

          </div>

          <div className="my-5 h-px bg-[#d1c3b3]" />

          <p className="text-[11px] leading-6 text-[#817469]">
            Order confirmation and delivery details
            will be available once your order is processed.
          </p>

        </div>


        {/* BUTTONS */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            to="/shop"
            className="inline-flex h-13 items-center justify-center gap-3 bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
          >
            Continue Shopping

            <ArrowRight
              size={15}
              strokeWidth={1.3}
            />
          </Link>

          <Link
            to="/"
            className="inline-flex h-13 items-center justify-center border border-[#cdbda6] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-[#62564d] transition hover:border-[#2b211c] hover:text-[#2b211c]"
          >
            Back to Home
          </Link>

        </div>

      </motion.div>

    </main>
  );
};

export default OrderSuccess;