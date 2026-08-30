import { motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const products = [
  {
    id: 1,
    name: "Celeste Pearl Necklace",
    category: "Necklaces",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 2,
    name: "Élan Gold Ring",
    category: "Rings",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 3,
    name: "Luna Drop Earrings",
    category: "Earrings",
    price: 3299,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 4,
    name: "Aurelia Bracelet",
    category: "Bracelets",
    price: 2899,
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 5,
    name: "Serena Pendant",
    category: "Necklaces",
    price: 3899,
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 6,
    name: "Aurelia Statement Ring",
    category: "Rings",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 7,
    name: "Elara Pearl Earrings",
    category: "Earrings",
    price: 3599,
    image:
      "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 8,
    name: "Solara Chain Bracelet",
    category: "Bracelets",
    price: 2699,
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=90",
  },
];

const categories = [
  "All",
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [showSort, setShowSort] = useState(false);

  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  /* FILTER + SEARCH + SORT */
  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        product.category
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") {
        return a.price - b.price;
      }

      if (sortBy === "price-high") {
        return b.price - a.price;
      }

      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      return a.id - b.id;
    });

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortBy("featured");
  };

  const hasFilters =
    search !== "" ||
    activeCategory !== "All" ||
    sortBy !== "featured";

  return (
    <main className="min-h-screen bg-[#f3eee7]">

      {/* PAGE HEADER */}
      <section className="border-b border-[#ded3c5] px-6 py-20 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px] text-center">

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]"
          >
            Koranpratha Jewellery
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-serif text-5xl text-[#2b211c] sm:text-6xl lg:text-7xl"
          >
            The Collection
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-[560px] text-[14px] leading-7 text-[#75685d]"
          >
            Discover timeless jewellery designed to become part
            of your everyday moments and unforgettable occasions.
          </motion.p>

        </div>

      </section>


      {/* FILTER BAR */}
      <section className="px-6 pt-10 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px] border-b border-[#ded3c5] pb-7">

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            {/* CATEGORIES */}
            <div className="flex flex-wrap items-center gap-6">

              {categories.map((category) => (

                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className={`relative pb-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    activeCategory === category
                      ? "text-[#9a794e]"
                      : "text-[#62564d] hover:text-[#9a794e]"
                  }`}
                >
                  {category}

                  {activeCategory === category && (
                    <span className="absolute bottom-0 left-0 h-px w-full bg-[#b89563]" />
                  )}
                </button>

              ))}

            </div>


            {/* SEARCH + SORT */}
            <div className="flex flex-col gap-3 sm:flex-row">

              {/* SEARCH */}
              <div className="relative">

                <Search
                  size={15}
                  strokeWidth={1.3}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b7b6c]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search jewellery..."
                  className="h-11 w-full border border-[#d3c5b3] bg-transparent pl-10 pr-10 text-[11px] text-[#40352e] outline-none transition placeholder:text-[#9a8d80] focus:border-[#b89563] sm:w-[230px]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#817469] hover:text-[#9a794e]"
                  >
                    <X size={14} />
                  </button>
                )}

              </div>


              {/* SORT */}
              <div className="relative">

                <button
                  type="button"
                  onClick={() =>
                    setShowSort(!showSort)
                  }
                  className="flex h-11 w-full items-center justify-center gap-2 border border-[#d3c5b3] px-5 text-[10px] uppercase tracking-[0.15em] text-[#62564d] transition hover:border-[#b89563] hover:text-[#9a794e] sm:w-auto"
                >
                  <SlidersHorizontal
                    size={15}
                    strokeWidth={1.3}
                  />

                  Sort
                </button>


                {showSort && (
                  <div className="absolute right-0 top-14 z-20 w-52 border border-[#d3c5b3] bg-[#f7f2eb] p-2 shadow-lg">

                    <button
                      type="button"
                      onClick={() => {
                        setSortBy("featured");
                        setShowSort(false);
                      }}
                      className={`block w-full px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] ${
                        sortBy === "featured"
                          ? "bg-[#e9dfd3] text-[#9a794e]"
                          : "text-[#62564d] hover:bg-[#eee5da]"
                      }`}
                    >
                      Featured
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSortBy("price-low");
                        setShowSort(false);
                      }}
                      className={`block w-full px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] ${
                        sortBy === "price-low"
                          ? "bg-[#e9dfd3] text-[#9a794e]"
                          : "text-[#62564d] hover:bg-[#eee5da]"
                      }`}
                    >
                      Price: Low to High
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSortBy("price-high");
                        setShowSort(false);
                      }}
                      className={`block w-full px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] ${
                        sortBy === "price-high"
                          ? "bg-[#e9dfd3] text-[#9a794e]"
                          : "text-[#62564d] hover:bg-[#eee5da]"
                      }`}
                    >
                      Price: High to Low
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSortBy("name");
                        setShowSort(false);
                      }}
                      className={`block w-full px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] ${
                        sortBy === "name"
                          ? "bg-[#e9dfd3] text-[#9a794e]"
                          : "text-[#62564d] hover:bg-[#eee5da]"
                      }`}
                    >
                      Name: A-Z
                    </button>

                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* PRODUCTS */}
      <section className="px-6 py-12 sm:px-8 lg:px-12 xl:px-16">

        <div className="mx-auto max-w-[1500px]">

          {/* RESULT INFO */}
          <div className="mb-8 flex items-center justify-between">

            <p className="text-[11px] text-[#817469]">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "piece"
                : "pieces"}
            </p>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[10px] uppercase tracking-[0.15em] text-[#9a794e] transition hover:text-[#2b211c]"
              >
                Clear Filters
              </button>
            )}

          </div>


          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">

              {filteredProducts.map((product, index) => (

                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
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


                    {/* WISHLIST */}
                    <button
                      type="button"
                      aria-label={
                        isInWishlist(product.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      onClick={() =>
                        toggleWishlist(product)
                      }
                      className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-all duration-300 group-hover:opacity-100 ${
                        isInWishlist(product.id)
                          ? "bg-[#2b211c] text-white opacity-100"
                          : "bg-[#f3eee7]/95 text-[#4d4037] opacity-0 hover:bg-[#2b211c] hover:text-white"
                      }`}
                    >
                      <Heart
                        size={17}
                        strokeWidth={1.3}
                        fill={
                          isInWishlist(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>


                    {/* ADD TO CART */}
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(product)
                      }
                      className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-3 bg-[#2b211c] py-3.5 text-[10px] uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-300 hover:bg-[#b89563] group-hover:opacity-100"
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
                        className="font-serif text-[18px] leading-6 text-[#2b211c] transition-colors hover:text-[#9a794e]"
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

          ) : (

            /* NO RESULTS */
            <div className="flex min-h-[350px] flex-col items-center justify-center border-t border-[#ded3c5] text-center">

              <Search
                size={25}
                strokeWidth={1.2}
                className="text-[#9a794e]"
              />

              <h2 className="mt-5 font-serif text-3xl text-[#2b211c]">
                No jewellery found
              </h2>

              <p className="mt-3 max-w-[400px] text-[13px] leading-6 text-[#75685d]">
                We couldn't find any pieces matching your
                search. Try another name or category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
              >
                View All Jewellery
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
};

export default Shop;