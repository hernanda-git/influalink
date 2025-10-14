"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeftEndOnRectangleIcon } from "@heroicons/react/24/outline";
import { Domine } from "next/font/google";
import { usePathname } from "next/navigation";

const domaine = Domine({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export default function Navbar() {
  const pathname = usePathname();

  // Don't render navbar on login page
  if (pathname === '/login') {
    return null;
  }

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Logo and Brand */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10">
              <Image
                src="/images/influalink.png"
                alt="Influalink"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className={`${domaine.className} text-lg sm:text-xl font-semibold text-gray-900 tracking-tight`}>
              influalink.io
            </span>
          </Link>

          {/* Right side - Sign In */}
          <div className="flex items-center">
            <Link
              href="/login"
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label="Sign In"
            >
              <ArrowLeftEndOnRectangleIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
