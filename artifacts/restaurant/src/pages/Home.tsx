import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu";

const CATEGORY_EMOJIS: Record<string, string> = {
  Starters: "🥗",
  Pizza: "🍕",
  Thali: "🍱",
  Desserts: "🍰",
  Drinks: "🥤",
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Starters: "Light bites & appetizers to begin your meal",
  Pizza: "Stone-baked pizzas with classic & signature toppings",
  Thali: "Wholesome Indian platters — a complete meal",
  Desserts: "Sweet endings to complete your experience",
  Drinks: "Fresh juices, lassi, shakes & more",
};

const CATEGORY_COLORS: Record<string, string> = {
  Starters: "from-green-50 to-emerald-100 border-green-200",
  Pizza: "from-orange-50 to-red-100 border-orange-200",
  Thali: "from-yellow-50 to-amber-100 border-yellow-200",
  Desserts: "from-pink-50 to-rose-100 border-pink-200",
  Drinks: "from-blue-50 to-sky-100 border-blue-200",
};

export default function Home() {
  const getItemCount = (category: string) =>
    MENU_ITEMS.filter(
      (i) => i.category === category && !i.id.startsWith("feat-")
    ).length;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[480px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-dining.png`}
            alt="Elegant dining room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="font-display text-5xl md:text-7xl text-white font-bold mb-5 drop-shadow-lg leading-tight">
              A Taste of <br />
              <span className="italic font-normal text-primary-foreground">
                Elegance
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
              एक अनूठे माहौल में पाककला का जादू अनुभव करें। जहाँ परंपरा और
              आधुनिकता का खूबसूरत मिलन होता है।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              What Would You Like?
            </h2>
            <div className="h-1 w-16 bg-accent mx-auto rounded-full" />
          </div>

          <div className="space-y-4">
            {MENU_CATEGORIES.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <Link href={`/category/${category.toLowerCase()}`}>
                  <div
                    className={`flex items-center gap-5 p-5 rounded-2xl border bg-gradient-to-r ${CATEGORY_COLORS[category]} cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]`}
                  >
                    {/* Emoji */}
                    <div className="w-14 h-14 bg-white/70 rounded-xl flex items-center justify-center text-3xl shadow-sm shrink-0">
                      {CATEGORY_EMOJIS[category]}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {category}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-0.5">
                        {CATEGORY_DESCRIPTIONS[category]}
                      </p>
                      <span className="text-xs font-semibold text-muted-foreground/70 mt-1 block">
                        {getItemCount(category)} items
                      </span>
                    </div>

                    {/* Arrow */}
                    <ChevronRight
                      size={22}
                      className="text-muted-foreground shrink-0"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance Quote */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src={`${import.meta.env.BASE_URL}images/pattern-bg.png`}
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="w-14 h-14 mx-auto mb-6 rounded-full border-2 border-accent/50 flex items-center justify-center bg-white/10 backdrop-blur-sm shadow-lg">
              <span
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  letterSpacing: "-0.03em",
                  color: "hsl(var(--accent))",
                  lineHeight: 1,
                }}
              >
                MB
              </span>
            </div>
            <blockquote className="font-display text-2xl md:text-4xl italic leading-relaxed max-w-3xl mx-auto">
              "खाना बनाना एक कला है, लेकिन खाना खाना एक अनुभव। हम हर पल को
              यादगार बनाने का प्रयास करते हैं।"
            </blockquote>
            <p className="mt-6 tracking-widest uppercase text-accent font-semibold text-sm">
              Chef Mohan Lal
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
