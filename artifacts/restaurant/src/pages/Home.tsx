import { Button } from "@/components/ui/Button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MENU_ITEMS } from "@/data/menu";
import { formatCurrency } from "@/lib/utils";

const FEATURED_CATEGORY_LINKS: Record<string, string> = {
  'feat-pizza': '/menu?category=Pizza',
  'feat-thali': '/menu?category=Thali',
  'feat-drinks': '/menu?category=Drinks',
};

export default function Home() {
  const featuredItems = MENU_ITEMS.filter(i => ['feat-pizza', 'feat-thali', 'feat-drinks'].includes(i.id));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-dining.png`}
            alt="Elegant dining room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 drop-shadow-lg leading-tight">
              A Taste of <br/> <span className="italic font-normal text-primary-foreground">Elegance</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              एक अनूठे माहौल में पाककला का जादू अनुभव करें। जहाँ परंपरा और आधुनिकता का खूबसूरत मिलन होता है।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/menu">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 rounded-full">
                  View Our Menu
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">Chef's Signatures</h2>
            <div className="h-1 w-20 bg-accent mx-auto rounded-full mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Curated masterpieces representing the pinnacle of our culinary philosophy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredItems.map((item, index) => (
              <Link key={item.id} href={FEATURED_CATEGORY_LINKS[item.id] || '/menu'}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="group cursor-pointer"
              >
                <div className="bg-card rounded-2xl overflow-hidden shadow-md border border-border/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={`${import.meta.env.BASE_URL}images/dish-placeholder.png`}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary shadow-sm">
                      {formatCurrency(item.price)}
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-2 block">{item.category}</span>
                    <h3 className="font-display text-2xl font-semibold mb-3">{item.name}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </motion.div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-16">
             <Link href="/menu">
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8">
                  Discover Full Menu
                </Button>
              </Link>
          </div>
        </div>
      </section>

      {/* Ambiance Quote */}
      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={`${import.meta.env.BASE_URL}images/pattern-bg.png`} className="w-full h-full object-cover" alt="" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="w-16 h-16 mx-auto mb-8 rounded-full border-2 border-accent/50 flex items-center justify-center bg-white/10 backdrop-blur-sm shadow-lg">
              <span
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: "1.5rem",
                  letterSpacing: "-0.03em",
                  color: "hsl(var(--accent))",
                  lineHeight: 1,
                }}
              >
                MB
              </span>
            </div>
            <blockquote className="font-display text-3xl md:text-5xl font-style: italic leading-relaxed max-w-4xl mx-auto">
              "खाना बनाना एक कला है, लेकिन खाना खाना एक अनुभव। हम हर पल को यादगार बनाने का प्रयास करते हैं।"
            </blockquote>
            <p className="mt-8 tracking-widest uppercase text-accent font-semibold text-sm">Chef Mohan Lal</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
