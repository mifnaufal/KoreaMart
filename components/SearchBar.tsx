interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="hf-card rounded-xl p-1">
      <div className="hf-dotgrid flex items-center gap-2 rounded-lg px-3 py-2.5 sm:py-3">
        <span className="text-lg sm:text-xl">🔎</span>
        <input
          type="text"
          placeholder="Cari produk..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          suppressHydrationWarning
          className="w-full bg-transparent px-1 text-base font-semibold outline-none placeholder:text-[#8d4b2f] sm:text-lg"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="rounded-lg bg-[#1f130e]/10 px-2 py-1 text-sm font-bold text-[#5f3a24]"
            aria-label="Hapus"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
