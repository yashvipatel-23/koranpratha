import { motion } from "framer-motion";
import {
    ArrowLeft,
    Check,
    CreditCard,
    Lock,
    MapPin,
    ShoppingBag,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const Checkout = () => {
    const navigate = useNavigate();

    const {
        cart,
        cartTotal,
    } = useCart();

    const [paymentMethod, setPaymentMethod] = useState("cod");

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const shipping = cartTotal >= 5000 ? 0 : 199;
    const total = cartTotal + shipping;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        navigate("/order-success");
    };

    /* EMPTY CART */
    if (cart.length === 0) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#f3eee7] px-6">
                <div className="text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#cdbda6] text-[#9a794e]">
                        <ShoppingBag
                            size={22}
                            strokeWidth={1.2}
                        />
                    </div>

                    <h1 className="mt-7 font-serif text-4xl text-[#2b211c]">
                        Your cart is empty.
                    </h1>

                    <p className="mt-4 text-[13px] text-[#75685d]">
                        Add something beautiful before checking out.
                    </p>

                    <Link
                        to="/shop"
                        className="mt-8 inline-flex bg-[#2b211c] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
                    >
                        Continue Shopping
                    </Link>

                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f3eee7]">

            {/* HEADER */}
            <section className="border-b border-[#ded3c5] px-6 py-12 sm:px-8 lg:px-12 xl:px-16">

                <div className="mx-auto max-w-[1500px]">

                    <Link
                        to="/cart"
                        className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#62564d] transition hover:text-[#9a794e]"
                    >
                        <ArrowLeft
                            size={15}
                            className="transition-transform group-hover:-translate-x-1"
                        />

                        Back to Cart
                    </Link>

                    <div className="mt-8">

                        <p className="text-[10px] uppercase tracking-[0.4em] text-[#9a794e]">
                            Koranpratha
                        </p>

                        <h1 className="mt-4 font-serif text-5xl text-[#2b211c] sm:text-6xl">
                            Checkout
                        </h1>

                    </div>

                </div>

            </section>


            {/* CHECKOUT */}
            <section className="px-6 py-14 sm:px-8 lg:px-12 xl:px-16">

                <form
                    onSubmit={handleSubmit}
                    className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1fr_400px]"
                >

                    {/* LEFT */}
                    <div>

                        {/* CUSTOMER INFORMATION */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="border-t border-[#d8ccbd] pt-7"
                        >

                            <div className="flex items-center gap-4">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2b211c] text-white">
                                    <span className="text-[11px]">
                                        01
                                    </span>
                                </div>

                                <div>

                                    <p className="text-[9px] uppercase tracking-[0.25em] text-[#9a794e]">
                                        Customer Details
                                    </p>

                                    <h2 className="mt-1 font-serif text-2xl text-[#2b211c]">
                                        Your Information
                                    </h2>

                                </div>

                            </div>


                            <div className="mt-8 grid gap-5 sm:grid-cols-2">

                                <Input
                                    label="First Name"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                />

                                <Input
                                    label="Last Name"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                />

                                <Input
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                                <Input
                                    label="Phone Number"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        </motion.section>


                        {/* SHIPPING */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="mt-14 border-t border-[#d8ccbd] pt-7"
                        >

                            <div className="flex items-center gap-4">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2b211c] text-white">
                                    <MapPin
                                        size={16}
                                        strokeWidth={1.2}
                                    />
                                </div>

                                <div>

                                    <p className="text-[9px] uppercase tracking-[0.25em] text-[#9a794e]">
                                        Delivery
                                    </p>

                                    <h2 className="mt-1 font-serif text-2xl text-[#2b211c]">
                                        Shipping Address
                                    </h2>

                                </div>

                            </div>


                            <div className="mt-8 space-y-5">

                                <Input
                                    label="Address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                />

                                <div className="grid gap-5 sm:grid-cols-3">

                                    <Input
                                        label="City"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />

                                    <Input
                                        label="State"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        required
                                    />

                                    <Input
                                        label="PIN Code"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                        </motion.section>


                        {/* PAYMENT */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-14 border-t border-[#d8ccbd] pt-7"
                        >

                            <div className="flex items-center gap-4">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2b211c] text-white">
                                    <CreditCard
                                        size={16}
                                        strokeWidth={1.2}
                                    />
                                </div>

                                <div>

                                    <p className="text-[9px] uppercase tracking-[0.25em] text-[#9a794e]">
                                        Payment
                                    </p>

                                    <h2 className="mt-1 font-serif text-2xl text-[#2b211c]">
                                        Payment Method
                                    </h2>

                                </div>

                            </div>


                            <div className="mt-8 space-y-3">

                                {/* COD */}
                                <PaymentOption
                                    value="cod"
                                    selected={paymentMethod === "cod"}
                                    onChange={setPaymentMethod}
                                    title="Cash on Delivery"
                                    description="Pay when your order arrives."
                                />

                                {/* ONLINE */}
                                <PaymentOption
                                    value="online"
                                    selected={paymentMethod === "online"}
                                    onChange={setPaymentMethod}
                                    title="Online Payment"
                                    description="UPI, cards and other secure payment methods."
                                />

                            </div>

                        </motion.section>

                    </div>


                    {/* RIGHT — ORDER SUMMARY */}
                    <motion.aside
                        initial={{ opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="h-fit bg-[#e9dfd3] p-7 sm:p-8 lg:sticky lg:top-8"
                    >

                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#9a794e]">
                            Your Selection
                        </p>

                        <h2 className="mt-4 font-serif text-3xl text-[#2b211c]">
                            Order Summary
                        </h2>


                        {/* ITEMS */}
                        <div className="mt-7 space-y-5">

                            {cart.map((item) => (

                                <div
                                    key={item.id}
                                    className="flex gap-4"
                                >

                                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#ddd1c2]">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />

                                        <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#2b211c] text-[9px] text-white">
                                            {item.quantity}
                                        </span>

                                    </div>

                                    <div className="flex flex-1 justify-between gap-3">

                                        <div>

                                            <p className="font-serif text-[15px] leading-5 text-[#2b211c]">
                                                {item.name}
                                            </p>

                                            <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-[#8a796a]">
                                                {item.category}
                                            </p>

                                        </div>

                                        <p className="whitespace-nowrap text-[12px] text-[#40352e]">
                                            ₹
                                            {(
                                                item.price * item.quantity
                                            ).toLocaleString("en-IN")}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>


                        <div className="my-7 h-px bg-[#d1c3b3]" />


                        {/* TOTALS */}
                        <div className="space-y-4 text-[13px]">

                            <div className="flex justify-between">

                                <span className="text-[#75685d]">
                                    Subtotal
                                </span>

                                <span className="text-[#40352e]">
                                    ₹{cartTotal.toLocaleString("en-IN")}
                                </span>

                            </div>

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


                        {/* GRAND TOTAL */}
                        <div className="flex items-center justify-between">

                            <span className="font-serif text-xl text-[#2b211c]">
                                Total
                            </span>

                            <span className="text-xl text-[#2b211c]">
                                ₹{total.toLocaleString("en-IN")}
                            </span>

                        </div>


                        {/* PLACE ORDER */}
                        <button
                            type="submit"
                            className="mt-8 flex h-14 w-full items-center justify-center gap-3 bg-[#2b211c] text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-[#b89563]"
                        >

                            <Check
                                size={16}
                                strokeWidth={1.4}
                            />

                            Place Order

                        </button>


                        {/* SECURITY */}
                        <div className="mt-6 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.12em] text-[#817469]">

                            <Lock
                                size={13}
                                strokeWidth={1.2}
                            />

                            Secure Checkout

                        </div>

                    </motion.aside>

                </form>

            </section>

        </main>
    );
};


/* INPUT COMPONENT */
const Input = ({
    label,
    name,
    type = "text",
    value,
    onChange,
    required = false,
}) => {
    return (
        <label className="block">

            <span className="mb-2 block text-[9px] uppercase tracking-[0.18em] text-[#75685d]">
                {label}
            </span>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className="h-12 w-full border border-[#d3c5b3] bg-transparent px-4 text-[13px] text-[#40352e] outline-none transition placeholder:text-[#a3978b] focus:border-[#b89563]"
            />

        </label>
    );
};


/* PAYMENT OPTION */
const PaymentOption = ({
    value,
    selected,
    onChange,
    title,
    description,
}) => {
    return (
        <label
            className={`flex cursor-pointer items-start gap-4 border p-5 transition ${selected
                    ? "border-[#b89563] bg-[#eee5da]"
                    : "border-[#d3c5b3] hover:border-[#b89563]"
                }`}
        >

            <input
                type="radio"
                name="payment"
                value={value}
                checked={selected}
                onChange={() => onChange(value)}
                className="mt-1 accent-[#2b211c]"
            />

            <div>

                <p className="text-[12px] font-medium text-[#40352e]">
                    {title}
                </p>

                <p className="mt-1 text-[11px] leading-5 text-[#817469]">
                    {description}
                </p>

            </div>

        </label>
    );
};

export default Checkout;