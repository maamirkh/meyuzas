import Image from "next/image";
import Link from "next/link";

const Header = () => {
  const email = "meyuzasdesigen@gmail.com";

  return (
    <header className="bg-gray-900 text-white shadow-lg w-full fixed top-0 left-0 z-50">

      {/* Top bar */}
      <div className="bg-black py-2 border-b">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm text-white">
          <span>Email: {email}</span>

          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-red-400">Facebook</a>
            <a href="#" className="hover:text-red-400">Twitter</a>
            <a href="#" className="hover:text-red-400">Instagram</a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto h-30">
        <div className="grid grid-cols-3 items-center">

          {/* Left: Search */}
          <div className="flex justify-start">
            <div className="relative w-full max-w-sm">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button className="absolute right-1 top-1 px-4 py-1 bg-red-600 text-white rounded-full hover:bg-blue-500">
                Search
              </button>
            </div>
          </div>

          {/* Center: Logo */}
          <div className="pt-2 flex justify-center">
            <Link href="/">
              <Image src="/logo1.png" alt="Logo" width={110} height={70} />
            </Link>
          </div>

          {/* Right: Icons */}
          <div className="flex justify-end space-x-4">
            <Link href="/cart" className="text-gray-300 hover:text-red-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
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

      {/* Nav Links */}
      <nav className="bg-gray-800 border-t border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-8 py-2">
            <Link href="/" className="text-gray-300 hover:text-red-500">Home</Link>
            <Link href="/products" className="text-gray-300 hover:text-red-500">Products</Link>
            <Link href="/about" className="text-gray-300 hover:text-red-500">About</Link>
            <Link href="/contact" className="text-gray-300 hover:text-red-500">Contact</Link>
          </div>
        </div>
      </nav>

    </header>
  );
};

export default Header;