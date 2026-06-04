import Image from "next/image";
import Link from "next/link";

export default function ProductsList({ products }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 group"
        >
          <div className="overflow-hidden">
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={300}
              height={300}
              className="w-full h-56 object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="p-5">
            <h2 className="font-bold text-lg text-gray-800 mb-2">
              {product.title}
            </h2>

            <p className="text-blue-600 font-bold text-xl mb-4">
              ${product.price}
            </p>

            <Link
              href={`/Products/${product.id}`}
              className="block text-center bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg hover:opacity-90 transition"
            >
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}