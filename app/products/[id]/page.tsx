import Image from 'next/image';

const products = [
    { id: 1, name: 'Summer Collection', price: '$45', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A beautiful summer collection for all occasions.' },
    { id: 2, name: 'Winter Collection', price: '$55', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A warm and cozy winter collection.' },
    { id: 3, name: 'Festive Collection', price: '$65', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A stunning festive collection for celebrations.' },
    { id: 4, name: 'Casual Collection', price: '$35', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A comfortable and stylish casual collection.' },
    { id: 5, name: 'Formal Collection', price: '$75', image: 'https://placehold.co/600x800/EEE/31343C', description: 'An elegant formal collection for professional settings.' },
    { id: 6, name: 'Bridal Collection', price: '$150', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A breathtaking bridal collection for your special day.' },
    { id: 7, name: 'Lawn Collection', price: '$40', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A light and airy lawn collection for hot weather.' },
    { id: 8, name: 'Silk Collection', price: '$80', image: 'https://placehold.co/600x800/EEE/31343C', description: 'A luxurious silk collection for a touch of class.' },
];

const ProductDetailPage = ({ params }: { params: { id: string } }) => {
  const product = products.find((p) => p.id === parseInt(params.id));

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Image src={product.image} alt={product.name} width={600} height={800} className="w-full rounded-lg shadow-md" />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl text-gray-800 mb-4">{product.price}</p>
          <p className="text-gray-600 mb-8">{product.description}</p>
          <div className="flex items-center mb-8">
            <label htmlFor="quantity" className="mr-4">Quantity:</label>
            <input type="number" id="quantity" name="quantity" min="1" defaultValue="1" className="w-20 p-2 border border-gray-300 rounded-md" />
          </div>
          <button className="bg-gray-900 text-white py-3 px-8 rounded-full w-full hover:bg-gray-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
