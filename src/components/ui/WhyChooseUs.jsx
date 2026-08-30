import { motion } from "framer-motion";
import {
  Gem,
  Heart,
  PackageCheck,
  RefreshCcw,
} from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "Thoughtfully crafted pieces made with carefully selected materials and attention to every detail.",
  },
  {
    icon: Heart,
    title: "Hypoallergenic",
    description:
      "Designed with comfort in mind, so you can wear your favourite pieces with confidence.",
  },
  {
    icon: PackageCheck,
    title: "Secure Packaging",
    description:
      "Every Koranpratha piece is carefully packed to arrive safely and beautifully at your doorstep.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description:
      "Shop with confidence with a simple and convenient return experience.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#f1e9e6] px-6 py-24 sm:px-8 lg:px-12 xl:px-16">

      <div className="mx-auto w-full max-w-[1500px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-[700px] text-center"
        >

          <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#c58b86]">
            The Koranpratha Promise
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#111111] sm:text-5xl lg:text-6xl">

            Made for the

            <span className="ml-2 italic font-light text-[#c58b86]">
              moments that matter.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-[560px] text-[14px] leading-7 text-[#756d69]">
            From the quality of our pieces to the way they reach you,
            every part of the Koranpratha experience is created with care.
          </p>

        </motion.div>


        {/* FEATURES */}
        <div className="grid grid-cols-1 border-t border-[#d8c9c5] sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group border-b border-[#d8c9c5] px-7 py-12 transition-colors duration-500 hover:bg-[#e8d8d5] sm:border-r lg:min-h-[300px]"
              >

                {/* ICON */}
                <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#c58b86] text-[#c58b86] transition-all duration-500 group-hover:bg-[#111111] group-hover:text-[#faf8f5]">

                  <Icon
                    size={20}
                    strokeWidth={1.2}
                  />

                </div>


                {/* NUMBER */}
                <p className="mb-4 text-[9px] tracking-[0.25em] text-[#c58b86]">
                  0{index + 1}
                </p>


                {/* TITLE */}
                <h3 className="font-serif text-[23px] text-[#111111]">
                  {feature.title}
                </h3>


                {/* DESCRIPTION */}
                <p className="mt-4 text-[13px] leading-6 text-[#756d69]">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;