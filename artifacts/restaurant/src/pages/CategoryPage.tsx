import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Check,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingBag,
  Flame,
  Snowflake,
} from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, toSlug, MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { useLang } from "@/context/LanguageContext";
import { UI, CATEGORY_NAME_HI, MENU_ITEM_NAME_HI } from "@/data/translations";
import { formatCurrency, cn } from "@/lib/utils";

const CATEGORY_EMOJI: Record<string, string> = {
  Beverages: "☕",
  "Maggi Special": "🍜",
  "Italian Cafe": "🫖",
  "Tandoori Tikka": "🔥",
  "South Indian": "🥥",
  "Desi Snack": "🥘",
  Mocktails: "🍹",
  "Sandwich & Burgers": "🍔",
  Pizzeria: "🍕",
  Pasta: "🍝",
  Shakes: "🥤",
  Desserts: "🍫",
  Soup: "🥣",
  Chinese: "🥢",
  "Mini Meal": "🍱",
  "Salad & Papad": "🥗",
  Raita: "🥛",
  "Dal Main Course": "🍲",
  "Special Paneer": "🧀",
  "Indian Special": "🍛",
  "Rajasthani Special": "👑",
  "Golden Rice": "🍚",
  Tandoor: "🫓",
  "Ice Cream": "🍦",
  "Special Combos": "🎯",
};

function SubcategoryIcon({ name }: { name: string }) {
  if (name === "Hot") return <Flame size={13} className="text-orange-500" />;
  if (name === "Cold") return <Snowflake size={13} className="text-blue-500" />;
  if (name === "Chocolate") return <span className="text-sm">🍫</span>;
  return null;
}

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
  const { lang } = useLang();
  const t = UI[lang];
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
  const hasSubcategories =
    groups.length > 1 || groups[0]?.[0] !== "__none__";

  const getCartItem = (id: string) => cartItems.find((i) => i.id === id);

  const toggleItem = (item: MenuItem) => {
    const existing = getCartItem(item.id);
    if (existing) removeFromCart(item.id);
    else addToCart(item);
  };

  const handleDecrease = (item: MenuItem) => {
    const existing = getCartItem(item.id);
    if (!existing) return;
    if (existing.quantity <= 1) removeFromCart(item.id);
    else updateQuantity(item.id, -1);
  };

  const itemName = (item: MenuItem) =>
    lang === "hi" ? (MENU_ITEM_NAME_HI[item.id] ?? item.name) : item.name;

  const subcategoryLabel = (key: string) => {
    if (lang === "hi") {
      if (key === "Hot") return t.hot;
      if (key === "Cold") return t.cold;
      if (key === "Chocolate") return t.chocolate;
    }
    return key;
  };

  const displayCategoryName =
    lang === "hi" ? (CATEGORY_NAME_HI[category ?? ""] ?? category) : category;

  if (!category) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-display mb-4">{t.categoryNotFound}</p>
          <button
            onClick={() => setLocation("/")}
            className="text-primary underline"
          >
            {t.goHome}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="pt-24 pb-40 min-h-screen relative"
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}images/texture-bg.jpg)`,
        backgroundSize: "600px auto",
        backgroundRepeat: "repeat",
      }}
    >
      {/* Texture overlay */}
      <div className="absolute inset-0 bg-background/72 pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => setLocation("/")}
            className="p-2 rounded-full hover:bg-white/60 backdrop-blur-sm transition-colors text-muted-foreground shrink-0"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <p className="text-muted-foreground text-xs uppercase tracking-widest">
              {t.ourMenu}
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
              <span>{CATEGORY_EMOJI[category] ?? "🍽️"}</span>
              {displayCategoryName}
            </h1>
          </div>
        </div>

        {/* Items grouped by subcategory */}
        {groups.map(([subcat, items]) => (
          <div key={subcat} className="mb-6">
            {hasSubcategories && subcat !== "__none__" && (
              <div className="flex items-center gap-2 mb-3 px-1">
                <SubcategoryIcon name={subcat} />
                <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                  {subcategoryLabel(subcat)}
                </span>
                <div className="flex-1 h-px bg-border/60" />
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.28 }}
                    className={cn(
                      "flex items-start gap-3 p-4 rounded-2xl border backdrop-blur-sm transition-all duration-200",
                      isSelected
                        ? "border-primary/50 bg-white/85 shadow-sm"
                        : "border-white/60 bg-white/70 hover:bg-white/85"
                    )}
                  >
                    {/* Tick */}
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
                          {itemName(item)}
                        </h3>
                        <span className="font-bold text-primary text-sm md:text-base shrink-0">
                          {formatCurrency(item.price)}
                        </span>
                      </div>

                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-3 mt-2.5"
                        >
                          <div className="flex items-center bg-background/80 border border-border rounded-full overflow-hidden shadow-sm">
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
                  {totalItems} {totalItems === 1 ? t.item : t.items}{" "}
                  {t.selected}
                </p>
              </div>
            </div>
            <button
              onClick={() => setLocation("/checkout")}
              className="bg-white text-primary font-bold px-5 py-2 rounded-xl hover:bg-white/90 transition-colors text-sm flex items-center gap-1.5"
            >
              {t.continue} →
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
