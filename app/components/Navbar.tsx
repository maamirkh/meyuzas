"use client";

import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-20 bg-black/40 backdrop-blur-sm">
      <div className="container mx-auto px-2 py-2 flex items-center justify-between">

        {/* Left Navigation */}
        <div className="hidden md:flex space-x-6 text-sm font-medium text-white">
          <Link href="/" className="hover:text-red-400">Home</Link>
          <Link href="/products" className="hover:text-red-400">Products</Link>
          <Link href="/about" className="hover:text-red-400">Sell</Link>
          <Link href="/contact" className="hover:text-red-400">Contact</Link>
        </div>

        {/* LOGO CENTERED */}
        <div className="flex-1 flex justify-center">
          <Link href="/">
            <Image
              src="/logo1.pnggggg"
              alt="Logo"
              width={160}
              height={60}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-6 text-white">
          <Link href="/cart" className="hover:text-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 
                0a2 2 0 100 4 2 2 0 000-4zm-8 
                2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </Link>

          <Link href="/login" className="hover:text-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M16 7a4 4 0 11-8 
                0 4 4 0 018 0zM12 14a7 7 0 
                00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
