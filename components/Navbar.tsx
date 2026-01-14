import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-gray-900"
        >
          <Image
            src="/images/site_icon.png"
            alt="ADShop logo"
            width={40}
            height={40}
            className="rounded-xl"
          />
          AD<span className="text-blue-600">Shop</span>
        </Link>

                {/* Search Bar */}
        <div className="flex flex-1 justify-center">
          <div className="flex w-full max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              className="
                w-full
                px-4 py-2
                border border-gray-300
                rounded-l-lg
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />
            <button
              className="
                px-5 py-2
                bg-blue-600
                text-white
                font-medium
                rounded-r-lg
                hover:bg-blue-700
                transition
              "
            >
              Search
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-blue-600 transition font-medium">
            Home
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-blue-600 transition font-medium">
            Products
          </Link>
          <Link href="/cart" className="relative text-gray-700 hover:text-blue-600 transition font-medium">
            Cart
            <span className="absolute -top-2 -right-3 text-xs bg-blue-600 text-white rounded-full px-1.5 py-0.5">
              0
            </span>
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition font-medium">
            Contact
          </Link>

          {/* Social Media Icons */}
          <div className="flex items-center gap-3 ml-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600">
              <FaFacebookF size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600">
              <FaTwitter size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-blue-600">
              <FaInstagram size={18} />
            </a>
          </div>

        </div>
      </nav>
    </header>
  );
}
