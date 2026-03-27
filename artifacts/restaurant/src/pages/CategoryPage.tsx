import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Check, Plus, Minus, ArrowLeft, ShoppingBag, Flame, Snowflake } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, toSlug, MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { formatCurrency, cn } from "@/lib/utils";

const CATEGORY_EMOJI: Record<string, string> = {
  "Beverages": "☕",
  "Maggi Special": "🍜",
  "Italian Cafe": "🫖",
  "Tandoori Tikka": "🔥",
  "South Indian": "🥥",
  "Desi Snack": "🥘",
  "Mocktails": "🍹",
  "Sandwich & Burgers": "🍔",
  "Pizzeria": "🍕",
  "Pasta": "🍝",
  "Shakes": "🥤",
  "Desserts": "🍫",
  "Soup": "🥣",
  "Chinese": "🥢",
  "Mini Meal": "🍱",
  "Salad & Papad": "🥗",
  "Raita": "🥛",
  "Dal Main Course": "🍲",
  "Special Paneer": "🧀",
  "Indian Special": "🍛",
  "Rajasthani Special": "👑",
  "Golden Rice": "🍚",
  "Tandoor": "🫓",
  "Ice Cream": "🍦",
  "Special Combos": "🎯",
};

const SUBCATEGORY_ICON: Record<string, React.ReactNode> = {
  "Hot": <Flame size={14} className="text-orange-500" />,
  "Cold": <Snowflake size={14} className="text-blue-500" />,
  "Chocolate": <span className="text-sm">🍫</span>,
};

function groupBySubcategory(items: MenuItem[]): [string, MenuItem[]][] {
  const order: string[] = [];
  const map: Record<string, MenuItem[]> = {};
  for (const item of items) {
    const key = item.subcategory ?? "__none__";
    if (!map[key]) {
      map[key] = [];
      order.push(key);
    }
    map[key].push(item);
  }
  return order.map((k) => [k, map[k]]);
}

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
    (c) => toSlug(c) === name?.toLowerCase()
  );

  const categoryItems = MENU_ITEMS.filter((item) => item.category === category);
  const groups = groupBySubcategory(categoryItems);
  const hasSubcategories = groups.length > 1 || groups[0]?.[0] !== "__none__";

  const getCartItem = (id: string) => cartItems.find((i) => i.id === id);

  const toggleItem = (item: MenuItem) => {
    const existing = getCartItem(item.id);
    if (existing) {
      removeFromCart(item.id);
    } else {
      addToCart(item);
    }
  };

  const handleDecrease = (item: MenuItem) => {
    const existing = getCartItem(item.id);
    if (!existing) return;
    if (existing.quantity <= 1) {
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
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => setLocation("/")}
            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground shrink-0"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <p className="text-muted-foreground text-xs uppercase tracking-widest">
              Our Menu
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
              <span>{CATEGORY_EMOJI[category] ?? "🍽️"}</span>
              {category}
            </h1>
          </div>
        </div>

        {/* Items — grouped by subcategory if applicable */}
        {groups.map(([subcat, items]) => (
          <div key={subcat} className="mb-6">
            {hasSubcategories && subcat !== "__none__" && (
              <div className="flex items-center gap-2 mb-3 px-1">
                {SUBCATEGORY_ICON[subcat] ?? null}
                <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                  {subcat}
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>
            )}

            <div className="space-y-2.5">
              {items.map((item, index) => {
                const cartItem = getCartItem(item.id);
                const qty = cartItem?.quantity ?? 0;
                const isSelected = qty > 0;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.28 }}
                    className={cn(
                      "flex items-start gap-3 p-4 rounded-2xl border transition-all duration-200",
                      isSelected
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-card"
                    )}
                  >
                    {/* Tick button */}
                    <button
                      onClick={() => toggleItem(item)}
                      className={cn(
                        "w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200",
                        isSelected
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-muted-foreground/40 hover:border-primary"
                      )}
                    >
                      {isSelected && <Check size={13} strokeWidth={3} />}
                    </button>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-semibold text-foreground text-sm md:text-base leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-bold text-primary text-sm md:text-base shrink-0">
                          {formatCurrency(item.price)}
                        </span>
                      </div>

                      {/* Quantity controls */}
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-3 mt-2.5"
                        >
                          <div className="flex items-center bg-background border border-border rounded-full overflow-hidden shadow-sm">
                            <button
                              onClick={() => handleDecrease(item)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-7 text-center font-bold text-sm">
                              {qty}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="text-xs text-muted-foreground">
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
        ))}
      </div>

      {/* Sticky Bottom Bar */}
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4"
        >
          <div className="max-w-2xl mx-auto bg-primary text-primary-foreground rounded-2xl shadow-2xl flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <ShoppingBag size={17} />
              </div>
              <div>
                <p className="font-bold text-base leading-none">
                  {formatCurrency(subtotal)}
                </p>
                <p className="text-primary-foreground/75 text-xs mt-0.5">
                  {totalItems} item{totalItems !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <button
              onClick={() => setLocation("/checkout")}
              className="bg-white text-primary font-bold px-5 py-2 rounded-xl hover:bg-white/90 transition-colors text-sm flex items-center gap-1.5"
            >
              Continue <span>→</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
