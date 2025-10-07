import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-3 shadow-sm bg-white text-gray-900">
      <Link href="/" className="flex items-center">
        <Image
          src="/images/rsa-logo-horizontal.png"
          alt="RS Advisory Services"
          width={1200}
          height={360}
          priority
          className="h-12 w-auto object-contain"
        />
      </Link>
      
      <nav className="space-x-6 text-sm font-medium">
        <Link href="/services" className="hover:underline hover:text-[#669980] transition-colors">
          Services
        </Link>
         <Link href="/industries" className="hover:underline hover:text-[#669980] transition-colors">
          Industries
        </Link>
        <Link href="/insights" className="hover:underline hover:text-[#669980] transition-colors">
          Insights
        </Link>
        <Link href="/pricing" className="hover:underline hover:text-[#669980] transition-colors">
          Pricing
        </Link>
        <Link href="/about" className="hover:underline hover:text-[#669980] transition-colors">
          About
        </Link>
        <Link 
          href="/contact" 
          className="px-4 py-2 border border-gray-800 rounded hover:bg-[#669980] hover:text-white hover:border-[#669980] transition-colors"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}