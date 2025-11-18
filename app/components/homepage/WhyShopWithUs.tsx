const WhyShopWithUs = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Why Shop With Us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 border border-gray-200 rounded-lg">
            <div className="flex justify-center items-center mb-4">
              {/* Icon for Fast Delivery */}
              <svg xmlns="http://www.w.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              variations of passages of Lorem Ipsum available
            </p>
          </div>
          <div className="text-center p-6 border border-gray-200 rounded-lg">
            <div className="flex justify-center items-center mb-4">
              {/* Icon for Free Shipping */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17H6a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1m-4 0h4m-4 4v4m-4-4h4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
            <p className="text-gray-600">
              variations of passages of Lorem Ipsum available
            </p>
          </div>
          <div className="text-center p-6 border border-gray-200 rounded-lg">
            <div className="flex justify-center items-center mb-4">
              {/* Icon for Best Quality */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Best Quality</h3>
            <p className="text-gray-600">
              variations of passages of Lorem Ipsum available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyShopWithUs;
