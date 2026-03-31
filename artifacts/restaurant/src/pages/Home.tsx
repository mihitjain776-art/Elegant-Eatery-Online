import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, toSlug } from "@/data/menu";
import { useLang } from "@/context/LanguageContext";
import { UI, CATEGORY_NAME_HI, CATEGORY_DESC_HI } from "@/data/translations";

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
  "Shakes":            "https://images.unsplash.com/photo-1568702846-7e20f92c8e7?auto=format&fit=crop&w=96&h=96&q=80",
  "Desserts":          "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=96&h=96&q=80",
  "Soup":              "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=96&h=96&q=80",
  "Chinese":           "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=96&h=96&q=80",
  "Mini Meal":         "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=96&h=96&q=80",
  "Salad & Papad":     "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=96&h=96&q=80",
  "Raita":             "https://images.unsplash.com/photo-1571160862942-03ac6d3e0a44?auto=format&fit=crop&w=96&h=96&q=80",
  "Dal Main Course":   "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=96&h=96&q=80",
  "Special Paneer":    "https://images.unsplash.com/photo-1631942696687-5be0e1b9e1f8?auto=format&fit=crop&w=96&h=96&q=80",
  "Indian Special":    "https://images.unsplash.com/photo-1585064474703-4d5c4c25bc54?auto=format&fit=crop&w=96&h=96&q=80",
  "Rajasthani Special":"https://images.unsplash.com/photo-1574781862393-f2f16a5fc1be?auto=format&fit=crop&w=96&h=96&q=80",
  "Golden Rice":       "https://images.unsplash.com/photo-1563379091339-03246963d7d4?auto=format&fit=crop&w=96&h=96&q=80",
  "Tandoor":           "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=96&h=96&q=80",
  "Ice Cream":         "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=96&h=96&q=80",
  "Special Combos":    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=96&h=96&q=80",
};

const CATEGORY_DESC_EN: Record<string, string> = {
  Beverages: "Hot & cold drinks to refresh you",
  "Maggi Special": "Our signature butter maggi",
  "Italian Cafe": "Hot coffee, cold brews & chocolate specials",
  "Tandoori Tikka": "Clay-oven grilled tikka platters",
  "South Indian": "Idli, vada & masala specials",
  "Desi Snack": "Crispy snacks & Indian street bites",
  Mocktails: "Chilled mocktails, all at ₹99",
  "Sandwich & Burgers": "Grilled sandwiches & loaded burgers",
  Pizzeria: "Stone-baked pizzas with classic toppings",
  Pasta: "Red, white & pink sauce pastas",
  Shakes: "Thick fruit & flavour shakes, all at ₹138",
  Desserts: "Sweet endings to your meal",
  Soup: "Warm soups, all at ₹99",
  Chinese: "Noodles, fried dishes & spicy Indo-Chinese",
  "Mini Meal": "Complete mini meals at ₹138",
  "Salad & Papad": "Fresh salads, crunchy papads",
  Raita: "Yogurt-based sides & plain dahi",
  "Dal Main Course": "Dal fry, tadka & dhaba-style dals",
  "Special Paneer": "Rich paneer gravies & specialties",
  "Indian Special": "Koftas, mushroom, soya & more",
  "Rajasthani Special": "Authentic flavours from Rajasthan",
  "Golden Rice": "Pulao, biryani & flavoured rice",
  Tandoor: "Rotis, naans & tandoor breads",
  "Ice Cream": "Scoops & sundae flavours",
  "Special Combos": "Value combo platters for sharing",
};

export default function Home() {
  const { lang } = useLang();
  const t = UI[lang];

  const getItemCount = (category: string) =>
    MENU_ITEMS.filter((i) => i.category === category).length;

  const categoryName = (cat: string) =>
    lang === "hi" ? (CATEGORY_NAME_HI[cat] ?? cat) : cat;

  const categoryDesc = (cat: string) =>
    lang === "hi"
      ? (CATEGORY_DESC_HI[cat] ?? "")
      : (CATEGORY_DESC_EN[cat] ?? "");

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{
        backgroundImage: `url(${BASE}images/texture-bg.jpg)`,
        backgroundSize: "600px auto",
        backgroundRepeat: "repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Hero — photo fades into texture below via CSS mask */}
      <section className="relative h-[68vh] min-h-[440px] flex items-center justify-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 30%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.2) 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 30%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.2) 82%, transparent 100%)",
          }}
        >
          <img
            src={`${BASE}images/hero-dining.png`}
            alt="Elegant dining room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/10" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1
              className="font-display text-5xl md:text-7xl text-white font-bold mb-6 leading-tight"
              style={{
                textShadow: "0 2px 16px rgba(0,0,0,0.95), 0 6px 40px rgba(0,0,0,0.75), 0 0 80px rgba(0,0,0,0.5)",
                ...(lang === "hi" ? { fontFamily: "'Yatra One', serif", fontWeight: 400 } : {}),
              }}
            >
              {t.heroLine1} <br />
              <span
                className={lang === "hi" ? "" : "italic font-normal"}
                style={lang === "hi" ? { fontFamily: "'Yatra One', serif", fontWeight: 400 } : {}}
              >
                {t.heroLine2}
              </span>
            </h1>

            {/* Tagline — stronger frosted pill, no border */}
            <div className="inline-block">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 h-px bg-[#c9993a]/80" />
                <span style={{ color: "#c9993a", fontSize: "10px" }}>◆</span>
                <div className="flex-1 h-px bg-[#c9993a]/80" />
              </div>
              <p
                className="text-sm md:text-[15px] font-medium tracking-widest uppercase px-6 py-2.5 rounded-sm"
                style={{
                  color: "#f5e6c0",
                  background: "rgba(15,6,2,0.88)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                  letterSpacing: "0.14em",
                }}
              >
                {t.heroSub}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-px bg-[#c9993a]/80" />
                <span style={{ color: "#c9993a", fontSize: "10px" }}>◆</span>
                <div className="flex-1 h-px bg-[#c9993a]/80" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories — seamlessly continues from texture */}
      <section className="pt-8 pb-6 relative">
        {/* Gradient overlay: transparent at top so hero bleeds in, then settles to background wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(var(--background-channel, 255 252 248) / 0.55) 10%, rgba(255,252,248,0.62) 40%)",
          }}
        />

        <div className="relative z-10 container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-6 relative">
            {/* Animated ambient glow behind the title */}
            <motion.div
              aria-hidden
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none"
              animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.48, 0.28] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                height: 80,
                background:
                  "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(201,153,58,0.35) 0%, transparent 75%)",
                filter: "blur(12px)",
              }}
            />
            {/* Subtle slow-spinning ring ornament */}
            <motion.div
              aria-hidden
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              style={{
                width: 140,
                height: 140,
                margin: "0 auto",
                borderRadius: "50%",
                border: "1px solid rgba(201,153,58,0.18)",
                boxShadow: "0 0 0 8px rgba(201,153,58,0.06)",
              }}
            />
            <h2 className="relative font-display text-3xl font-bold text-foreground mb-2">
              {t.whatWouldYouLike}
            </h2>
            <div className="h-1 w-14 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MENU_CATEGORIES.map((category, index) => {
              const imgSrc = CATEGORY_IMAGE[category] ?? `${BASE}images/dish-placeholder.png`;
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.35 }}
                >
                  <Link href={`/category/${toSlug(category)}`}>
                    <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/60 bg-white/75 backdrop-blur-sm cursor-pointer hover:bg-white/90 hover:shadow-md hover:border-primary/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-black/8 shadow-sm">
                        <img
                          src={imgSrc}
                          alt={category}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = `${BASE}images/dish-placeholder.png`;
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-lg font-bold text-foreground leading-tight">
                          {categoryName(category)}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-0.5 truncate">
                          {categoryDesc(category)}
                        </p>
                        <span className="text-xs font-medium text-muted-foreground/60 mt-0.5 block">
                          {getItemCount(category)}{" "}
                          {lang === "hi" ? "आइटम" : "items"}
                        </span>
                      </div>
                      <ChevronRight
                        size={20}
                        className="text-muted-foreground shrink-0"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chef Quote — Rajasthani texture with rich sepia overlay, feathered edges */}
      <section className="py-10 relative overflow-hidden">
        {/* Gradient top edge — blends from category section into dark quote section */}
        <div
          className="absolute inset-x-0 top-0 h-20 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, rgba(255,252,248,0.55) 0%, transparent 100%)",
          }}
        />
        {/* Deep sepia-maroon wash */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(45,14,6,0.84)" }}
        />
        {/* Gradient bottom edge — blends out cleanly */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(45,14,6,0.0) 0%, transparent 100%)",
          }}
        />

        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 max-w-xs mx-auto mb-6">
              <div className="flex-1 h-px bg-[#c9993a]/60" />
              <span style={{ color: "#c9993a", fontSize: "14px" }}>❋</span>
              <div className="flex-1 h-px bg-[#c9993a]/60" />
            </div>

            <blockquote
              className="font-display text-xl md:text-3xl italic leading-relaxed max-w-2xl mx-auto"
              style={{ color: "#f5e6c0" }}
            >
              {t.chefQuote}
            </blockquote>
            <p
              className="mt-5 tracking-widest uppercase font-semibold text-sm"
              style={{ color: "#c9993a" }}
            >
              {t.chefName}
            </p>

            <div className="flex items-center gap-4 max-w-xs mx-auto mt-6">
              <div className="flex-1 h-px bg-[#c9993a]/60" />
              <span style={{ color: "#c9993a", fontSize: "14px" }}>❋</span>
              <div className="flex-1 h-px bg-[#c9993a]/60" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
