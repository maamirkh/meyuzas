import ProductCard from "../components/homepage/ProductCard";

const products = [
  { id: 1, name: 'Summer Collection', price: '$45', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 2, name: 'Winter Collection', price: '55', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 3, name: 'Festive Collection', price: '65', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 4, name: 'Casual Collection', price: '35', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 5, name: 'Formal Collection', price: '75', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 6, name: 'Bridal Collection', price: '150', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 7, name: 'Lawn Collection', price: '40', image: 'https://placehold.co/300x400/EEE/31343C' },
  { id: 8, name: 'Silk Collection', price: '80', image: 'https://placehold.co/300x400/EEE/31343C' },
];

const ProductsPage = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
