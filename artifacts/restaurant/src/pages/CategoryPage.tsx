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

const BASE = import.meta.env.BASE_URL;

const CATEGORY_IMAGE: Record<string, string> = {
  "Beverages":         `${BASE}images/categories/beverages.png`,
  "Maggi Special":     `${BASE}images/categories/maggi-special.png`,
  "Italian Cafe":      `${BASE}images/categories/italian-cafe.png`,
  "Tandoori Tikka":    `${BASE}images/categories/tandoori-tikka.png`,
  "South Indian":      `${BASE}images/categories/south-indian.png`,
  "Desi Snack":        `${BASE}images/categories/desi-snack.png`,
  "Mocktails":         `${BASE}images/categories/mocktails.png`,
  "Sandwich & Burgers":`${BASE}images/categories/sandwich-burgers.png`,
  "Pizzeria":          `${BASE}images/categories/pizzeria.png`,
  "Pasta":             `${BASE}images/categories/pasta.png`,
  "Shakes":            "https://images.unsplash.com/photo-1568702846-7e20f92c8e7?auto=format&fit=crop&w=400&h=200&q=80",
  "Desserts":          "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&h=200&q=80",
  "Soup":              "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&h=200&q=80",
  "Chinese":           "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&h=200&q=80",
  "Mini Meal":         "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&h=200&q=80",
  "Salad & Papad":     "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&h=200&q=80",
  "Raita":             "https://images.unsplash.com/photo-1571160862942-03ac6d3e0a44?auto=format&fit=crop&w=400&h=200&q=80",
  "Dal Main Course":   "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=400&h=200&q=80",
  "Special Paneer":    "https://images.unsplash.com/photo-1631942696687-5be0e1b9e1f8?auto=format&fit=crop&w=400&h=200&q=80",
  "Indian Special":    "https://images.unsplash.com/photo-1585064474703-4d5c4c25bc54?auto=format&fit=crop&w=400&h=200&q=80",
  "Rajasthani Special":"https://images.unsplash.com/photo-1574781862393-f2f16a5fc1be?auto=format&fit=crop&w=400&h=200&q=80",
  "Golden Rice":       "https://images.unsplash.com/photo-1563379091339-03246963d7d4?auto=format&fit=crop&w=400&h=200&q=80",
  "Tandoor":           "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=200&q=80",
  "Ice Cream":         "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&h=200&q=80",
  "Special Combos":    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&h=200&q=80",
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

  const categoryImg = CATEGORY_IMAGE[category] ?? `${BASE}images/dish-placeholder.png`;

  return (
    <div
      className="pb-40 min-h-screen relative"
      style={{
        backgroundImage: `url(${BASE}images/texture-bg.jpg)`,
        backgroundSize: "600px auto",
        backgroundRepeat: "repeat",
      }}
    >
      {/* Texture overlay */}
      <div className="absolute inset-0 bg-background/72 pointer-events-none" />

      {/* Category banner */}
      <div className="relative z-10 w-full h-44 md:h-56 overflow-hidden">
        <img
          src={categoryImg}
          alt={category}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = `${BASE}images/dish-placeholder.png`;
          }}
        />
        {/* Dark gradient so the back button and title are readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/50" />

        {/* Back button */}
        <button
          onClick={() => setLocation("/")}
          className="absolute top-14 left-4 p-2 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm transition-colors text-white"
        >
          <ArrowLeft size={20} />
        </button>

        {/* Title overlay on banner */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <p className="text-white/70 text-xs uppercase tracking-widest mb-0.5">
            {t.ourMenu}
          </p>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white drop-shadow-md">
            {displayCategoryName}
          </h1>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-2xl mt-6">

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
