import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const { totalItems, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-40 transition-all duration-300",
        isScrolled || location !== "/"
          ? "glass-panel py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link 
          href="/" 
          className="font-display text-2xl md:text-3xl font-bold tracking-wider text-primary flex items-center gap-3"
        >
          <span
            className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center shadow-md shrink-0 border-2 border-primary"
            style={{ background: "hsl(var(--primary))" }}
          >
            <span
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "-0.03em",
                color: "hsl(var(--primary-foreground))",
                lineHeight: 1,
              }}
            >
              MB
            </span>
          </span>
          MANNAT DHABA
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={cn(
                "text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300",
                location === link.path ? "text-primary after:scale-x-100" : "text-foreground/80"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Cart Button */}
        <Button
          variant={isScrolled || location !== "/" ? "outline" : "default"}
          className={cn(
            "relative rounded-full px-4 gap-2",
            !isScrolled && location === "/" && "bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
          )}
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag size={18} />
          <span className="font-semibold text-sm">Cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
              {totalItems}
            </span>
          )}
        </Button>
      </div>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-xl animate-in slide-in-from-top-4">
          <nav className="flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "px-6 py-4 text-sm font-medium tracking-wide uppercase border-l-4",
                  location === link.path
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-transparent text-foreground hover:bg-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
