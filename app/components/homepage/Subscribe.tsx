import Image from 'next/image';

const Subscribe = () => {
  return (
    <section className="relative bg-gray-900 text-white py-20">
      <Image
        src="https://placehold.co/1920x400/444/FFF"
        alt="Subscribe Background"
        layout="fill"
        objectFit="cover"
        quality={100}
        className="z-0 opacity-50"
      />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Subscribe To Get Discount Offers</h2>
        <p className="text-gray-300 mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
        </p>
        <form className="max-w-md mx-auto">
          <div className="flex items-center">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-4 py-3 rounded-l-md text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-red-500 text-white font-bold px-8 py-3 rounded-r-md hover:bg-red-600"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Subscribe;
