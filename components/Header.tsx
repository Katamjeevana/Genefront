"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function Header({ theme = "light" }: { theme?: "light" | "dark" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const baseLinkClasses =
    theme === "dark"
      ? "text-black hover:text-blue-600 transition-colors font-medium cursor-pointer"
      : "text-white hover:text-blue-600 transition-colors font-medium cursor-pointer";

  const activeLinkClasses = "text-blue-600 font-semibold !important";

        const getLinkClass = (href: string) => {
        const currentPath = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;
        console.log("Current path:", pathname);
        const isActive =
          href === "/"
            ? currentPath === "/"
            : currentPath.startsWith(href);

        return isActive
          ? `${activeLinkClasses} ${baseLinkClasses}`
          : baseLinkClasses;
      };


  const buttonClasses =
    theme === "dark"
      ? "bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors font-medium whitespace-nowrap cursor-pointer"
      : "bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium whitespace-nowrap cursor-pointer";

  return (
    <header className="top-0 z-50">
      <nav className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="cursor-pointer">
            <Image
              src="/images/Gene Front FINAL 1.png"
              alt="Genefront Logo"
              width={136}
              height={60}
              className="object-contain relative left-10 top-0"
            />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={getLinkClass("/")}>
              Home
            </Link>
            <Link href="/technology" className={getLinkClass("/technology")}>
              Our Technology
            </Link>
            <Link href="/products" className={getLinkClass("/products")}>
              Products
            </Link>
            <Link href="/services" className={getLinkClass("/services")}>
              Services
            </Link>
            <Link href="/about" className={getLinkClass("/about")}>
              About Us
            </Link>
            <Link href="/news" className={getLinkClass("/news")}>
              News
            </Link>
            <Link href="/contact" className={buttonClasses}>
              Contact Us
            </Link>
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3 pt-4">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/technology" className="text-black hover:text-blue-600 transition-colors font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Our Technology
              </Link>
              <Link href="/products" className="text-black hover:text-blue-600 transition-colors font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Products
              </Link>
              <Link href="/services" className="text-black hover:text-blue-600 transition-colors font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Services
              </Link>
              <Link href="/about" className="text-black hover:text-blue-600 transition-colors font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                About Us
              </Link>
              <Link href="/news" className="text-black hover:text-blue-600 transition-colors font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                News
              </Link>
              <Link href="/contact" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium text-center whitespace-nowrap cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}