"use client";

import { useState } from "react";

export default function ProductTabs({
  description,
}: {
  description: string;
}) {
  const [tab, setTab] = useState<"desc" | "reviews">("desc");

  return (
    <div className="border rounded-xl p-6">
      {/* Tabs */}
      <div className="flex gap-6 border-b mb-4">
        <button
          onClick={() => setTab("desc")}
          className={`pb-2 ${
            tab === "desc"
              ? "border-b-2 border-black font-semibold"
              : "text-gray-500"
          }`}
        >
          Description
        </button>

        <button
          onClick={() => setTab("reviews")}
          className={`pb-2 ${
            tab === "reviews"
              ? "border-b-2 border-black font-semibold"
              : "text-gray-500"
          }`}
        >
          Reviews
        </button>
      </div>

      {/* Content */}
      {tab === "desc" ? (
        <p className="text-gray-700 leading-relaxed">
          {description}
        </p>
      ) : (
        <div className="space-y-3">
          <p>⭐ John: Great quality!</p>
          <p>⭐ Sarah: Fast delivery.</p>
          <p>⭐ Alex: Worth the price.</p>
        </div>
      )}
    </div>
  );
}
