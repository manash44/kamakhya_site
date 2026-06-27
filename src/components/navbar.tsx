"use client";

import { useState, useEffect } from "react";
import { Search, Flame } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-6 md:px-12 py-6 flex items-center justify-between",
        scrolled ? "bg-background/80 backdrop-blur-md py-4" : "bg-transparent"
      )}
    >
      <div className="flex items-center gap-2">
        <Flame className="w-6 h-6 text-primary" />
        <span className="font-heading font-bold text-xl tracking-wider uppercase">
          Kamakhya
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
        <Link href="#history" className="hover:text-primary transition-colors">
          History
        </Link>
        <Link href="#experience" className="hover:text-primary transition-colors">
          Experience
        </Link>
        <Link href="#festivals" className="hover:text-primary transition-colors">
          Festivals
        </Link>
        <Link href="#visit" className="hover:text-primary transition-colors">
          Plan Visit
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <button aria-label="Search" className="hover:text-primary transition-colors">
          <Search className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}
