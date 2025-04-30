import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 shadow-sm bg-white text-gray-900">
      <Link href="/">
        <span className="text-2xl font-bold">SCubits</span>
      </Link>
      <nav className="space-x-6 text-sm font-medium">
        <Link href="/platform" className="hover:underline">Platform</Link>
        <Link href="/use-cases" className="hover:underline">Use Cases</Link>
        <Link href="/pricing" className="hover:underline">Pricing</Link>
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/contact" className="px-4 py-2 border border-gray-800 rounded hover:bg-gray-800 hover:text-white transition">Contact</Link>
        <Link href="/portal" className="px-4 py-2 border border-gray-800 rounded hover:bg-gray-800 hover:text-white transition">Client Portal</Link>
      </nav>
    </header>
  );
}