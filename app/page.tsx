import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main
      className="
        min-h-screen
        bg-[url('/images/Background.png')]
        bg-cover
        bg-center
        bg-no-repeat
      "
    >
      <Navbar />
      
      <section className="flex items-center justify-center px-8 py-12 min-h-screen gap-12 bg-black/50">
        
        

        {/* Right: Text + Button */}
        <div className="max-w-lg text-left text-white">
          <h1 className="text-6xl font-bold mb-4">ONLINE SHOPPING</h1>
          <h3 className="text-4xl mb-4">LIMITED STOCK</h3>

          <p className="text-gray-200 mb-6 text-justify">
            Step into a world where every click brings you closer to exactly what you've been searching for.
            Our thoughtfully curated collection is designed not just to meet your needs, but to inspire your lifestyle,
            offering a seamless shopping experience from discovery to delivery.
          </p>

          <div className="flex justify-center mt-6">
            <Link
              href="/products"
              className="
                inline-flex items-center justify-center
                px-8 py-3
                bg-blue-600 text-white
                font-semibold
                rounded-xl
                shadow-md
                no-underline
                hover:bg-blue-700
                transition
              "
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Left: Image */}
        <div className="flex-shrink-0">
          <Image
            src="/images/Shopping_image.jpg"
            alt="E-commerce hero image"
            width={500}
            height={700}
            className="rounded-full object-cover border-[10px] border-whiteshadow-lg"
          />
        </div>

      </section>
    </main>
  );
}
