"use client";

interface Props {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onChange,
}: Props) {
  return (
    <aside className="bg-white rounded-xl shadow p-5 w-60">
      <h3 className="font-bold text-lg mb-4">Categories</h3>

      <ul className="space-y-2">
        <li>
          <button
            onClick={() => onChange("All")}
            className={`w-full text-left px-3 py-2 rounded-lg ${
              selected === "All"
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            All
          </button>
        </li>

        {categories.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => onChange(cat)}
              className={`w-full text-left px-3 py-2 rounded-lg ${
                selected === cat
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}