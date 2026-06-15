"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Dumbbell, Menu, X, Zap } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/facilities", label: "Facilities" },
    { href: "/trainers", label: "Trainers" },

    { href: "/contact", label: "Contact" },
  ]

  return (
    <>
      {/* Floating Navigation */}
      <nav
        className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-700 ${
          scrolled ? "scale-95" : "scale-100"
        }`}
      >
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/20 to-cyan-600/20 rounded-full blur-xl animate-pulse"></div>

          {/* Main nav container */}
          <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full px-8 py-4 flex items-center space-x-8">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity animate-pulse"></div>
                <div className="relative w-10 h-10 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full flex items-center justify-center transform group-hover:rotate-180 transition-transform duration-500">
                  <Dumbbell className="h-5 w-5 text-white" />
                </div>
              </div>
              <span className="font-black text-xl bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                THE FITNESS GARAGE
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-6 py-2 rounded-full transition-all duration-300 ${
                    pathname === item.href ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <span className="relative z-10 font-medium">{item.label}</span>
                  {pathname === item.href && (
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 rounded-full animate-pulse"></div>
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/contact"><Button className="relative bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white px-6 py-2 rounded-full font-semibold overflow-hidden group">
                <span className="relative z-10 flex items-center">
                  <Zap className="mr-2 h-4 w-4" />
                  Join Now
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 to-violet-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"></div>
              </Button></Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-4">
            <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-2xl transition-all duration-300 ${
                    pathname === item.href
                      ? "text-white bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact"><Button className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-3 rounded-2xl font-semibold">
                Join Now
              </Button></Link>
              </div>
          </div>
        )}
      </nav>
    </>
  )
}
