interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`whitespace-nowrap rounded-lg border-2 px-3 py-1.5 text-xs font-bold uppercase active:scale-95 sm:px-4 sm:py-2 sm:text-sm ${
            selectedCategory === category
              ? "border-[#1f130e] bg-[#ff5a00] text-white"
              : "border-[#1f130e] bg-[#fff7e8] text-[#1f130e]"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
