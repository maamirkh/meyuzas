import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: 'Summer Collection',
    price: '$45',
    image: 'https://placehold.co/300x400/EEE/31343C',
  },
  {
    id: 2,
    name: 'Winter Collection',
    price: '$55',
    image: 'https://placehold.co/300x400/EEE/31343C',
  },
  {
    id: 3,
    name: 'Festive Collection',
    price: '$65',
    image: 'https://placehold.co/300x400/EEE/31343C',
  },
  {
    id: 4,
    name: 'Casual Collection',
    price: '$35',
    image: 'https://placehold.co/300x400/EEE/31343C',
  },
];

const NewArrivals = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">New Arrivals</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
