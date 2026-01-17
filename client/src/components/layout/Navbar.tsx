import { Link } from "wouter";
import { User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
      isScrolled 
        ? "border-neutral-800 bg-neutral-950/80 backdrop-blur" 
        : "border-transparent bg-neutral-950"
    }`}>
      <div className="container mx-auto px-4 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center">
          <Link href="/">
            <a className="font-display text-2xl font-bold uppercase tracking-tighter text-white hover:text-yellow-500 transition-colors py-2">
              App<span className="text-yellow-500">BJJ</span>
            </a>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/features"><a className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Funcionalidades</a></Link>
          <Link href="/pricing"><a className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Preços</a></Link>
          <Link href="/schools"><a className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Academias</a></Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden text-white">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/dashboard">
            <Button className="hidden md:flex gap-2 bg-yellow-600 hover:bg-yellow-500 text-black font-bold">
              <User className="h-4 w-4" />
              Entrar
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}