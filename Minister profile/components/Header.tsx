import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-[#0B5ED7] text-white">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/sindh-logo.png" alt="Govt of Sindh" width={50} height={50} />
          <span className="font-semibold">
            Government of Sindh
          </span>
        </div>
        <nav className="space-x-6">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
