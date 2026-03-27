import { Link, useLocation } from "wouter";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const { totalItems, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onHero = !isScrolled && location === "/";

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-40 transition-all duration-300",
        isScrolled || location !== "/"
          ? "glass-panel py-2"
          : "bg-transparent py-3"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between relative">
        {/* Left spacer (keeps logo centred) */}
        <div className="w-24" />

        {/* Centre — Logo image */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <img
            src={`${import.meta.env.BASE_URL}images/mannat-logo.png`}
            alt="Mannat Dhaba"
            className={cn(
              "object-contain transition-all duration-300 drop-shadow-md",
              isScrolled || location !== "/"
                ? "h-12 md:h-14"
                : "h-16 md:h-20"
            )}
          />
        </Link>

        {/* Right — Cart button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className={cn(
            "relative flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200",
            onHero
              ? "border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
          )}
        >
          <ShoppingBag size={14} />
          <span>Cart</span>
          {totalItems > 0 && (
            <span className="ml-0.5 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
