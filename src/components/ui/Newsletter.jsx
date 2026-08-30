import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-[#111111] px-6 py-24 sm:px-8 lg:px-12 xl:px-16">

      <div className="mx-auto w-full max-w-[1500px]">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[850px] text-center"
        >

          {/* ICON */}
          <div className="mx-auto mb-7 flex h-12 w-12 items-center justify-center rounded-full border border-[#c58b86] text-[#c58b86]">
            <Mail size={18} strokeWidth={1.2} />
          </div>

          {/* LABEL */}
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#c58b86]">
            Stay Connected
          </p>

          {/* HEADING */}
          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#faf8f5] sm:text-5xl lg:text-6xl">

            Stay in the

            <span className="ml-2 italic font-light text-[#e8d8d5]">
              know.
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-6 max-w-[570px] text-[14px] leading-7 text-[#aaa3a0]">
            Be the first to discover new collections, exclusive pieces,
            styling inspiration, and special offers from Koranpratha.
          </p>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-[580px] flex-col gap-3 sm:flex-row"
          >

            <div className="relative flex-1">

              <Mail
                size={16}
                strokeWidth={1.3}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#756d69]"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="h-14 w-full border border-[#46413f] bg-transparent pl-12 pr-5 text-sm text-[#faf8f5] outline-none placeholder:text-[#756d69] focus:border-[#c58b86]"
              />

            </div>

            <button
              type="submit"
              className="group flex h-14 items-center justify-center gap-3 bg-[#faf8f5] px-7 text-[10px] uppercase tracking-[0.2em] text-[#111111] transition-all duration-300 hover:bg-[#c58b86] hover:text-white"
            >
              Subscribe

              <ArrowRight
                size={15}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </form>

          {/* SUCCESS MESSAGE */}
          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 text-xs tracking-wide text-[#c58b86]"
            >
              Thank you for joining the Koranpratha family. ✦
            </motion.p>
          )}

          {/* PRIVACY */}
          <p className="mt-6 text-[9px] tracking-wide text-[#68615e]">
            By subscribing, you agree to receive occasional emails from
            Koranpratha. You can unsubscribe anytime.
          </p>

        </motion.div>

      </div>

    </section>
  );
};

export default Newsletter;