'use client';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react";
import { useState } from "react";


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-background sticky top-0 z-50 w-full border-b border-border/40 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}

          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">J</span>
            </div>
            <span className="hidden sm:inline font-bold text-lg">Jomapet Pharmacy</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-foreground hover:text-primary transition">
              Products
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition">
              Services
            </Link>
            <Link href="/blog" className="text-foreground hover:text-primary transition">
              Health Tips
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* <Button variant='ghost' size='icon' className="hidden md:inline-flex" >
              <Search className="w-5 h-5" />
            </Button> */}

            {/* <Button variant='ghost' size='icon' asChild className="hidden md:inline-flex" >
              <Link href="/wishlist">
                <Heart className="w-5 h-5" />
              </Link>
            </Button> */}

            <Button variant='ghost' size='icon' asChild className="hidden md:inline-flex" >
              <Link href="/cart">
                <ShoppingCart className="w-5 h-5" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild>
              <Link href="/account">
                <User className="w-5 h-5" />
              </Link>
            </Button>

            {/* Mobile Menu Toggle*/}
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <>
            <nav className="md:hidden flex flex-col gap-4 pb-4">
              <Link href="/products" className="px-4 py-2 hover:bg-muted/50 rounded">
                Products
              </Link>
              <Link href="/services" className="px-4 py-2 hover:bg-muted/50 rounded">
                Services
              </Link>
              <Link href="/blog" className="px-4 py-2 hover:bg-muted/50 rounded">
                Health Tips
              </Link>
              <Link href="/about" className="px-4 py-2 hover:bg-muted/50 rounded">
                About
              </Link>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}