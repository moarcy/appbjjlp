import { Link } from "wouter";
import { User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/">
            <a className="font-display text-2xl font-bold uppercase tracking-tighter hover:text-primary transition-colors">
              Mat<span className="text-primary">Manager</span>
            </a>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/features"><a className="text-sm font-medium hover:text-primary transition-colors">Features</a></Link>
          <Link href="/pricing"><a className="text-sm font-medium hover:text-primary transition-colors">Pricing</a></Link>
          <Link href="/schools"><a className="text-sm font-medium hover:text-primary transition-colors">Find School</a></Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/dashboard">
            <Button className="hidden md:flex gap-2">
              <User className="h-4 w-4" />
              Member Login
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}