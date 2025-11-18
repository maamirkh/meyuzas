"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-[550px] md:h-[700px] text-white overflow-hidden">

      {/* Background Image */}
      <Image
        src="/hero.png"
        alt="Hero Background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* HERO CONTENT */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">

        {/* Animated Heading */}
        <motion.h1
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-xl"
        >
          Start Your <span className="text-gray-200">Favorite Shopping</span>
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="text-lg md:text-xl mb-6 text-gray-200 max-w-2xl"
        >
          Discover top quality products with the best prices — just one click away!
        </motion.p>

        {/* Button (you can animate this also) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/products"
            className="bg-red-600 hover:bg-red-700 transition-all duration-300 text-white font-semibold py-3 px-10 rounded-full shadow-lg text-lg"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
