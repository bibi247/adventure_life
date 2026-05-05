"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Menu, X, User, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  locale: string;
}

export default function Header({ locale }: HeaderProps) {
  const t = useTranslations("nav");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: t("home"), href: "/" },
    { label: t("about"), href: "/about" },
    { label: t("brands"), href: "/brands" },
    { label: t("contact"), href: "/contact" },
  ];

  const toggleLocale = locale === "mn" ? "en" : "mn";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">
              Open Adventures
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === item.href || pathname === `/${locale}${item.href}`
                    ? "text-blue-600"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <Link
              href={pathname}
              locale={toggleLocale}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{locale === "mn" ? "EN" : "MN"}</span>
            </Link>

            {/* Auth Buttons */}
            <Link
              href="/login"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              {t("login")}
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              <User className="w-4 h-4 mr-1" />
              {t("signup")}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-base font-medium text-gray-700 hover:text-blue-600"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-gray-100 space-y-3">
                <Link
                  href={pathname}
                  locale={toggleLocale}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <Globe className="w-4 h-4" />
                  {locale === "mn" ? "English" : "Монгол"}
                </Link>
                <Link
                  href="/login"
                  className="block text-base font-medium text-gray-700"
                >
                  {t("login")}
                </Link>
                <Link
                  href="/signup"
                  className="block w-full text-center rounded-lg bg-blue-600 px-4 py-2 text-base font-medium text-white"
                >
                  {t("signup")}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
