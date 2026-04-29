import Link from "next/link";
import CartIcon from "@/components/CartIcon";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#1f130e] bg-[#ff5a00]">
      <nav className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg border-2 border-[#1f130e] bg-[#fff7e8] px-2 py-1 sm:px-3 sm:py-1.5"
        >
          <span className="inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-lg border-2 border-[#1f130e] bg-[#ff5a00] text-xs font-black text-white sm:text-sm">
            HF
          </span>
          <span className="hf-display text-xl leading-none text-[#1f130e] sm:text-2xl lg:text-3xl">
            HidayahFood
          </span>
        </Link>
        <CartIcon />
      </nav>
    </header>
  );
}
