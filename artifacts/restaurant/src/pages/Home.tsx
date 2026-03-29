import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, toSlug } from "@/data/menu";
import { useLang } from "@/context/LanguageContext";
import { UI, CATEGORY_NAME_HI, CATEGORY_DESC_HI } from "@/data/translations";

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
    /* Texture is the true base layer of the whole page */
    <div
      className="flex flex-col min-h-screen"
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}images/texture-bg.jpg)`,
        backgroundSize: "600px auto",
        backgroundRepeat: "repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Hero — photo dissolves into texture below via CSS mask */}
      <section className="relative h-[68vh] min-h-[440px] flex items-center justify-center">
        {/* CSS mask makes the photo+overlay physically fade to transparent,
            so the parent's Rajasthani texture bleeds through seamlessly */}
        <div
          className="absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 35%, rgba(0,0,0,0.6) 65%, transparent 90%)",
            maskImage:
              "linear-gradient(to bottom, black 35%, rgba(0,0,0,0.6) 65%, transparent 90%)",
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/hero-dining.png`}
            alt="Elegant dining room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/20" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1
              className="font-display text-5xl md:text-7xl text-white font-bold mb-6 drop-shadow-lg leading-tight"
              style={lang === "hi" ? { fontFamily: "'Yatra One', serif", fontWeight: 400 } : {}}
            >
              {t.heroLine1} <br />
              <span
                className={lang === "hi" ? "" : "italic font-normal"}
                style={lang === "hi" ? { fontFamily: "'Yatra One', serif", fontWeight: 400 } : {}}
              >
                {t.heroLine2}
              </span>
            </h1>

            {/* Tagline — frosted pill so it stays readable against any background */}
            <div className="inline-block">
              {/* Top ornament line */}
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 h-px bg-[#c9993a]/80" />
                <span style={{ color: "#c9993a", fontSize: "10px" }}>◆</span>
                <div className="flex-1 h-px bg-[#c9993a]/80" />
              </div>
              <p
                className="text-sm md:text-[15px] font-medium tracking-widest uppercase px-6 py-2 rounded-sm"
                style={{
                  color: "#f5e6c0",
                  background: "rgba(30,12,4,0.62)",
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                  border: "1px solid rgba(201,153,58,0.45)",
                  textShadow: "0 1px 6px rgba(0,0,0,0.8)",
                  letterSpacing: "0.12em",
                }}
              >
                {t.heroSub}
              </p>
              {/* Bottom ornament line */}
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-px bg-[#c9993a]/80" />
                <span style={{ color: "#c9993a", fontSize: "10px" }}>◆</span>
                <div className="flex-1 h-px bg-[#c9993a]/80" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories — sits directly on the texture (no second background needed) */}
      <section className="py-12 relative">
        {/* Light wash so cards read clearly against texture */}
        <div className="absolute inset-0 bg-background/60" />

        <div className="relative z-10 container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl font-bold text-foreground mb-2">
              {t.whatWouldYouLike}
            </h2>
            <div className="h-1 w-14 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MENU_CATEGORIES.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04, duration: 0.35 }}
              >
                <Link href={`/category/${toSlug(category)}`}>
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/60 bg-white/75 backdrop-blur-sm cursor-pointer hover:bg-white/90 hover:shadow-md hover:border-primary/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                      {CATEGORY_EMOJI[category] ?? "🍽️"}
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
            ))}
          </div>
        </div>
      </section>

      {/* Chef Quote — Rajasthani texture with rich sepia overlay */}
      <section className="py-16 relative overflow-hidden">
        {/* Deep sepia-maroon wash over the same fixed texture */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(45,14,6,0.82)" }}
        />
        {/* Subtle top/bottom texture-blend gradient so it flows into the sections */}
        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent to-transparent" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Top ornament */}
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

            {/* Bottom ornament */}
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
