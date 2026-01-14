import { products } from "@/lib/products";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import AddToCart from "@/components/AddToCart";
import ProductTabs from "@/components/ProductTabs";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetails({ params }: PageProps) {
  const { id } = await params; // ✅ unwrap params

  const product = products.find((p) => p.id === id);

  if (!product) {
    return <p>Product not found</p>;
  }

   return (
    <main className="mx-auto px-12 
        min-h-screen
        bg-[url('/images/Back_Products.jpg')]
        bg-cover
        bg-center
        bg-no-repeat">
      
      <div className="mb-10">
        <Navbar />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 px-12 gap-10 items-center">

        {/* LEFT: Product Image */}
        <div className="flex justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={450}
            height={450}
            className="rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* MIDDLE: Product Info */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-3">
            {product.name}
          </h1>

          {/* Stars + Reviews */}
          <div className="flex items-center gap-4 mb-4 text-sm">
            <span className="text-yellow-500">★★★★★</span>
            <span className="text-gray-600">
              128 reviews • 540 orders
            </span>
          </div>

          {/* Stock */}
          <p className="mb-4">
            
              <span className="text-green-600 font-semibold">
                In Stock
              </span>
            
          </p>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          {/* Sizes */}
          <div className="mb-6">
            <p className="font-semibold mb-2">Size</p>
            <div className="flex gap-2">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className="border px-4 py-1 rounded-lg hover:bg-gray-100"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="mb-6">
            <p className="font-semibold mb-2">Color</p>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-black cursor-pointer"></span>
              <span className="w-6 h-6 rounded-full bg-red-500 cursor-pointer"></span>
              <span className="w-6 h-6 rounded-full bg-blue-500 cursor-pointer"></span>
            </div>
          </div>
        </div>

        {/* RIGHT: Add to Cart */}
        <AddToCart price={product.price} />

      </div>

      {/* BOTTOM TABS */}
      <div className="mt-16 px-12">
        <div className="bg-white rounded-xl shadow-lg">
          <ProductTabs description={product.description} />
        </div>
      </div>
    </main>
  );
}
