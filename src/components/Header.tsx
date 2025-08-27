"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");

  // Menu list
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  // Language list
  const languages = [
    { code: "en", label: "EN", flag: "/images/icon_en.svg" },
    { code: "vi", label: "VI", flag: "/images/icon_vi.svg" },
  ];

  const handleLanguageChange = (lang: string) => {
    setCurrentLang(lang);
    setIsLangOpen(false);
  };

  return (
    <nav className="relative">
      <div className="mt-4 bg-blue-900 rounded-full px-8 py-4 shadow-lg max-w-[1216px] mx-auto">
        <div className="flex items-center justify-between max-w-7xl mx-auto ">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/logo_vikble.svg"
              alt="logo_vikble"
              width={211}
              height={46}
              className="object-cover"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-[42px]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-white hover:text-[#FF5050] transition-colors font-inter font-medium text-xl leading-[30px] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#FF5050] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center space-x-8 relative">
            {/* Language selector */}
            <div
              className="min-w-[78px] flex justify-around  items-center space-x-1 text-white cursor-pointer hover:text-blue-200 transition-colors relative"
              onClick={() => setIsLangOpen(!isLangOpen)}
            >
              {languages.find((lang) => lang.code === currentLang) && (
                <div className="flex justify-center items-center gap-1 py-1 ">
                  <Image
                    src={
                      languages.find((lang) => lang.code === currentLang)
                        ?.flag || ""
                    }
                    alt="flag"
                    width={16}
                    height={16}
                    className="object-cover rounded-full"
                  />
                  <span className="text-sm">
                    {languages.find((lang) => lang.code === currentLang)?.label}
                  </span>
                </div>
              )}
              <ChevronDown className="w-6 h-6" />
            </div>

            {/* Dropdown languages */}
            {isLangOpen && (
              <div className="absolute top-10 mt-2 bg-white rounded-lg shadow-lg py-2 w-28 z-10">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className="flex items-center gap-2 px-3 py-1 w-full hover:bg-gray-100 text-sm text-gray-700"
                    onClick={() => handleLanguageChange(lang.code)}
                  >
                    <Image
                      src={lang.flag}
                      alt={lang.label}
                      width={16}
                      height={16}
                      className="object-cover rounded-full"
                    />
                    {lang.label}
                  </button>
                ))}
              </div>
            )}

            {/* Book Now button */}
            <button className="font-inter font-medium text-lg leading-[28px] tracking-normal text-[#002D6D] bg-[#FFFFFF] hover:bg-[#E8F0F9] transition px-7 py-4 rounded-full cursor-pointer">
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden mx-4 mt-2 bg-blue-800 rounded-2xl px-6 py-4 shadow-lg">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white hover:text-blue-200 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile language selector */}
            <div className="flex flex-col gap-2 pt-4 border-t border-blue-700">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`flex items-center gap-2 px-3 py-1 rounded-md ${
                    currentLang === lang.code
                      ? "bg-blue-700 text-white"
                      : "text-gray-200 hover:bg-blue-600"
                  }`}
                  onClick={() => handleLanguageChange(lang.code)}
                >
                  <Image
                    src={lang.flag}
                    alt={lang.label}
                    width={16}
                    height={16}
                    className="object-cover rounded-full"
                  />
                  {lang.label}
                </button>
              ))}
              <button className="bg-white text-blue-900 hover:bg-blue-50 rounded-full px-4 py-2 text-sm font-medium mt-2">
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
