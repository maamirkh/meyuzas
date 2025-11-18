import Image from "next/image";
import Link from "next/link";

const Header = () => {
  const email = "meyuzasdesigen@gmail.com";

  return (
    <header className="bg-gray-900 text-white shadow-lg w-full fixed top-0 left-0 z-50">






      {/* Main header */}
      <div className="container mx-auto h-30">
        <div className="flex items-center justify-between py-4">

          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image src="/logo1.png" alt="Logo" width={110} height={70} />
            </Link>
          </div>

          {/* Center: Nav Links */}
          <nav className="flex-grow flex justify-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-red-500">Home</Link>
            <Link href="/products" className="text-gray-300 hover:text-red-500">Products</Link>
            <Link href="/sale" className="text-red-500 font-bold animate-blink hover:text-red-500">Sale</Link>
            <Link href="/contact" className="text-gray-300 hover:text-red-500">Contact</Link>
          </nav>

          {/* Right: Search and Icons */}
          <div className="flex items-center space-x-4">
            <div className="relative w-full max-w-xs">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button className="absolute right-1 top-1 px-4 py-1 bg-red-600 text-white rounded-full hover:bg-blue-500">
                Search
              </button>
            </div>
            <Link href="/cart" className="text-gray-300 hover:text-red-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </Link>

            <Link href="/login" className="text-gray-300 hover:text-red-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
          </div>

        </div>
      </div>

    </header>
  );
};

export default Header;