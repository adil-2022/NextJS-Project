"use client";

import { useState } from "react";

type Props = {
  price: number;
};

export default function AddToCart({ price }: Props) {
  const [quantity, setQuantity] = useState(1);

  const total = price * quantity;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
      
      <h3 className="text-xl font-bold mb-4">Buy Now</h3>

      {/* Quantity */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Quantity
        </label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-full border rounded-lg px-3 py-2"
        />
      </div>

      {/* Total */}
      <div className="mb-4">
        <p className="text-gray-600">Total price</p>
        <p className="text-2xl font-semibold">${total}</p>
      </div>

      {/* Buttons */}
      <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
        Add to Cart
      </button>

      <button className="w-full mt-3 bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition">
        Add to Wishlist
      </button>

      {/* Shipping info */}
      <div className="mt-6 text-sm text-gray-500 space-y-1">
        <p>🚚 Free shipping over $100</p>
        <p>📦 Delivery in 2–4 business days</p>
        <p>↩️ 30-day return policy</p>
      </div>
    </div>
  );
}
