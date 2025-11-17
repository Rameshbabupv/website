"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = {
  products: [
    { name: "Supply Chain Suite", href: "/products/supply-chain" },
    { name: "Manufacturing OS", href: "/products/manufacturing" },
    { name: "Textile Suite", href: "/products/textile" },
    { name: "Apparel Platform", href: "/products/apparel" },
    { name: "Business Apps", href: "/products/business-apps" },
  ],
  industries: [
    { name: "Distribution", href: "/industries/distribution" },
    { name: "Manufacturing", href: "/industries/manufacturing" },
    { name: "Textiles", href: "/industries/textiles" },
    { name: "Apparel", href: "/industries/apparel" },
  ],
  solutions: [
    { name: "Procurement Solutions", href: "/solutions/procurement" },
    { name: "Sales & Service", href: "/solutions/sales" },
    { name: "Maintenance", href: "/solutions/maintenance" },
  ],
  company: [
    { name: "About Us", href: "/company/about" },
    { name: "Careers", href: "/company/careers" },
    { name: "Contact", href: "/contact" },
  ],
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/80 backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/images/logo.webp"
              alt="Systech"
              width={140}
              height={50}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavDropdown title="Products" items={navigation.products} />
            <NavDropdown title="Industries" items={navigation.industries} />
            <NavDropdown title="Solutions" items={navigation.solutions} />
            <Link
              href="/services"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Services
            </Link>
            <Link
              href="/saas"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              SaaS
            </Link>
            <Link
              href="/resources"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Resources
            </Link>
            <NavDropdown title="Company" items={navigation.company} />
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/contact">Contact Sales</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/demo">Get Demo</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <MobileNavSection title="Products" items={navigation.products} />
            <MobileNavSection title="Industries" items={navigation.industries} />
            <MobileNavSection title="Solutions" items={navigation.solutions} />
            <Link
              href="/services"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
            >
              Services
            </Link>
            <Link
              href="/saas"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
            >
              SaaS
            </Link>
            <Link
              href="/resources"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
            >
              Resources
            </Link>
            <MobileNavSection title="Company" items={navigation.company} />
            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/contact">Contact Sales</Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="/demo">Get Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

function NavDropdown({
  title,
  items,
}: {
  title: string
  items: { name: string; href: string }[]
}) {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors flex items-center">
        {title}
        <ChevronDown className="ml-1 h-4 w-4" />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-56 rounded-lg bg-white shadow-lg border py-2 animate-fade-in">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function MobileNavSection({
  title,
  items,
}: {
  title: string
  items: { name: string; href: string }[]
}) {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="border-b pb-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-gray-700"
      >
        {title}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
        />
      </button>
      {isOpen && (
        <div className="pl-4 space-y-2 mt-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-3 py-2 text-sm text-gray-600 hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
