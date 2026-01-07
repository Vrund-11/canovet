"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import NavLink from "./NavLink";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) {
      const timer = setTimeout(() => setIsOpen(false), 0);
      return () => clearTimeout(timer);
    }
  }, [isMobile]);

  useEffect(() => {
    const handleHashChange = () => setActiveHash(window.location.hash);
    handleHashChange(); // Initial check
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center text-white">
            <span className="text-xl font-bold">🐾</span>
          </div>
          <span className="text-2xl font-bold text-gray-900">Canovet</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="/#about">About Us</NavLink>
          <NavLink href="/#pet-parents">Pet Parents</NavLink>
          <NavLink href="/#partners">Partners</NavLink>
          <NavLink href="/#how-it-works">How It Works</NavLink>
          <NavLink href="/#faq">FAQ</NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant="outline" 
            className={cn(
              "rounded-full px-6 border-gray-200 transition-colors",
              activeHash === "#contact" 
                ? "bg-brand-orange text-white border-brand-orange hover:bg-brand-orange/90" 
                : "hover:bg-brand-orange hover:text-white hover:border-brand-orange text-gray-600"
            )} 
            asChild
          >
            <Link href="/#contact">Contact Us</Link>
          </Button>
          <Button 
            className={cn(
              "rounded-full px-6 transition-colors",
              activeHash === "#contact"
                ? "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50" // Inactive state when Contact is active
                : "bg-brand-orange hover:bg-brand-orange/90 text-white", // Default/Active state
              activeHash === "#partner-form" && "ring-2 ring-offset-2 ring-brand-orange"
            )} 
            asChild
          >
            <Link href="/#partner-form">Partner With Us</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-4 flex flex-col gap-4 shadow-lg animate-in slide-in-from-top-5">
          <NavLink href="/#about" onClick={() => setIsOpen(false)}>About Us</NavLink>
          <NavLink href="/#pet-parents" onClick={() => setIsOpen(false)}>Pet Parents</NavLink>
          <NavLink href="/#partners" onClick={() => setIsOpen(false)}>Partners</NavLink>
          <NavLink href="/#how-it-works" onClick={() => setIsOpen(false)}>How It Works</NavLink>
          <NavLink href="/#faq" onClick={() => setIsOpen(false)}>FAQ</NavLink>
          <div className="flex flex-col gap-2 mt-2">
            <Button variant="outline" asChild className="w-full rounded-full">
              <Link href="/#contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
            </Button>
            <Button asChild className="w-full rounded-full bg-brand-orange hover:bg-brand-orange/90 text-white">
              <Link href="/#partner-form" onClick={() => setIsOpen(false)}>Partner With Us</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
