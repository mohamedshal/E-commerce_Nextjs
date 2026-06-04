import Image from "next/image";

export default function ProductDetails({ product }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-10 p-8">

            {/* Product Image */}
            <div className="flex justify-center items-center overflow-hidden">
              <Image
                width={500}
                height={500}
                src={product.thumbnail}
                alt={product.title}
                className="
                  rounded-2xl
                  transition-all
                  duration-500
                  hover:scale-110
                  cursor-pointer
                "
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full w-fit font-semibold mb-4">
                Featured Product
              </span>

              <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
                {product.title}
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold text-blue-600">
                  ${product.price}
                </span>

                <span className="line-through text-gray-400 text-xl">
                  ${(product.price * 1.3).toFixed(0)}
                </span>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Sale
                </span>
              </div>

              <div className="flex gap-4">
                <button
                  className="
                    bg-gradient-to-r
                    from-blue-600
                    to-purple-600
                    text-white
                    px-8
                    py-3
                    rounded-xl
                    font-semibold
                    hover:scale-105
                    transition
                    duration-300
                  "
                >
                  Add to Cart
                </button>

                <button
                  className="
                    border-2
                    border-blue-600
                    text-blue-600
                    px-8
                    py-3
                    rounded-xl
                    font-semibold
                    hover:bg-blue-600
                    hover:text-white
                    transition
                    duration-300
                  "
                >
                  Buy Now
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}