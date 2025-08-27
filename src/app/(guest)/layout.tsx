"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const GuestLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className=" bg-white shadow-md fixed w-full top-0 left-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            MyWebsite
          </Link>
          {/* Menu */}
          <nav className="flex gap-6 text-gray-700 font-medium">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <Link href="/HomeHeader" className="hover:text-blue-600 transition">
              HomeHeader
            </Link>
            <Link href="/Sports" className="hover:text-blue-600 transition">
              Sports
            </Link>
            <Link href="/Services" className="hover:text-blue-600 transition">
              Services
            </Link>
            <Link href="/LatestNew" className="hover:text-blue-600 transition">
              LatestNew
            </Link>
            <Link href="/TextLayout" className="hover:text-blue-600 transition">
              TextLayout
            </Link>
            <Link href="/Layout" className="hover:text-blue-600 transition">
              Layout
            </Link>
            <Link
              href="/ImageChoose"
              className="hover:text-blue-600 transition"
            >
              ImageChoose
            </Link>
          </nav>

          {/* Back Button */}
          {/* <button
            onClick={() => router.back()}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            ← Back
          </button> */}
          <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
            Login
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow md:mt-20 mt-16">{children}</main>

      {/* Footer */}
      <footer className="bg-blue-700 text-white text-center py-6 mt-10">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </footer>
    </div>
  );
};

export default GuestLayout;
