// src/components/Footer.tsx
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full text-center text-sm text-gray-500 py-8">
      &copy; {new Date().getFullYear()} Rainbow Sunshine, LLC. All rights reserved.
    </footer>
  );
}
