const Footer = () => {
  const email = "meyuzasdesigen@gmail.com";

  return (
    <footer className="bg-gray-800 text-white pt-16 pb-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-lg font-bold mb-4">About Us</h3>
            <p className="text-gray-400">
              Meyuzas Design is a brand dedicated to providing high-quality, unstitched clothing for the modern woman.
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <p className="text-gray-400 mb-2">Email: {email}</p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-4">Customer Service</h3>
            <ul>
              <li><a href="/contact" className="text-gray-400 hover:text-white">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Returns</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Site Map</a></li>
            </ul>
          </div>

          {/* My Account */}
          <div>
            <h3 className="text-lg font-bold mb-4">My Account</h3>
            <ul>
              <li><a href="/login" className="text-gray-400 hover:text-white">My Account</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Order History</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Wish List</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Newsletter</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Stay up to date with our latest news and promotions.
            </p>
            <form>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-2 text-gray-800 bg-white border border-gray-300 rounded-l-md focus:outline-none"
                />
                <button className="px-4 py-2 bg-red-500 text-white rounded-r-md hover:bg-red-600">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="text-center text-gray-500 pt-8 mt-8 border-t border-gray-700">
          <p>&copy; {new Date().getFullYear()} Meyuzas Design. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
