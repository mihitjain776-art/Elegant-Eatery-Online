import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Check, Plus, Minus, ArrowLeft, ShoppingBag } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { formatCurrency, cn } from "@/lib/utils";

const CATEGORY_EMOJIS: Record<string, string> = {
  Starters: "🥗",
  Pizza: "🍕",
  Thali: "🍱",
  Desserts: "🍰",
  Drinks: "🥤",
};

export default function CategoryPage() {
  const { name } = useParams<{ name: string }>();
  const [, setLocation] = useLocation();
  const {
    addToCart,
    updateQuantity,
    removeFromCart,
    items: cartItems,
    subtotal,
    totalItems,
  } = useCart();

  const category = MENU_CATEGORIES.find(
    (c) => c.toLowerCase() === name?.toLowerCase()
  );

  const categoryItems = MENU_ITEMS.filter(
    (item) => item.category === category && !item.id.startsWith("feat-")
  );

  const getCartItem = (id: string) => cartItems.find((i) => i.id === id);

  const toggleItem = (item: (typeof MENU_ITEMS)[0]) => {
    const cartItem = getCartItem(item.id);
    if (cartItem) {
      removeFromCart(item.id);
    } else {
      addToCart(item);
    }
  };

  const handleDecrease = (item: (typeof MENU_ITEMS)[0]) => {
    const cartItem = getCartItem(item.id);
    if (!cartItem) return;
    if (cartItem.quantity <= 1) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, -1);
    }
  };

  if (!category) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-display mb-4">Category not found</p>
          <button
            onClick={() => setLocation("/")}
            className="text-primary underline"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-40 min-h-screen bg-background">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setLocation("/")}
            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground"
          >
            <ArrowLeft size={22} />
          </button>
          <div>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">
              Our Menu
            </p>
            <h1 className="font-display text-3xl font-bold text-foreground flex items-center gap-2">
              {CATEGORY_EMOJIS[category] || "🍽️"} {category}
            </h1>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {categoryItems.map((item, index) => {
            const cartItem = getCartItem(item.id);
            const qty = cartItem?.quantity || 0;
            const isSelected = qty > 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className={cn(
                  "flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200",
                  isSelected
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card"
                )}
              >
                {/* Tick / Check button */}
                <button
                  onClick={() => toggleItem(item)}
                  className={cn(
                    "w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all duration-200",
                    isSelected
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-muted-foreground/40 hover:border-primary"
                  )}
                >
                  {isSelected && <Check size={14} strokeWidth={3} />}
                </button>

                {/* Item Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-semibold text-foreground text-base leading-snug">
                      {item.name}
                    </h3>
                    <span className="font-bold text-primary text-base shrink-0">
                      {formatCurrency(item.price)}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Quantity controls — shown when selected */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 mt-3"
                    >
                      <div className="flex items-center bg-background border border-border rounded-full overflow-hidden shadow-sm">
                        <button
                          onClick={() => handleDecrease(item)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-bold text-base">
                          {qty}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        = {formatCurrency(item.price * qty)}
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4"
        >
          <div className="max-w-2xl mx-auto bg-primary text-primary-foreground rounded-2xl shadow-2xl flex items-center justify-between px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingBag size={18} />
              </div>
              <div>
                <p className="font-bold text-lg leading-none">
                  {formatCurrency(subtotal)}
                </p>
                <p className="text-primary-foreground/80 text-sm">
                  {totalItems} item{totalItems !== 1 ? "s" : ""} selected
                </p>
              </div>
            </div>
            <button
              onClick={() => setLocation("/checkout")}
              className="bg-white text-primary font-bold px-6 py-2.5 rounded-xl hover:bg-white/90 transition-colors text-base flex items-center gap-2"
            >
              Continue
              <span className="text-lg">→</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
