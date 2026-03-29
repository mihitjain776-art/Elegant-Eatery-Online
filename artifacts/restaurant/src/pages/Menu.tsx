import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Check } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { formatCurrency, cn } from "@/lib/utils";
import { useSearch } from "wouter";

const CATEGORY_IMAGES: Record<string, string> = {
  "Beverages": "categories/beverages.png",
  "Maggi Special": "categories/maggi-special.png",
  "Italian Cafe": "categories/italian-cafe.png",
  "Tandoori Tikka": "categories/tandoori-tikka.png",
  "South Indian": "categories/south-indian.png",
  "Desi Snack": "categories/desi-snack.png",
  "Mocktails": "categories/mocktails.png",
  "Sandwich & Burgers": "categories/sandwich-burgers.png",
  "Pizzeria": "categories/pizzeria.png",
  "Pasta": "categories/pasta.png",
  "Shakes": "categories/beverages.png",
  "Desserts": "categories/desi-snack.png",
  "Soup": "categories/south-indian.png",
  "Chinese": "categories/pasta.png",
  "Mini Meal": "categories/south-indian.png",
  "Salad & Papad": "categories/desi-snack.png",
  "Raita": "categories/beverages.png",
  "Dal Main Course": "categories/tandoori-tikka.png",
  "Special Paneer": "categories/tandoori-tikka.png",
  "Indian Special": "categories/tandoori-tikka.png",
  "Rajasthani Special": "categories/tandoori-tikka.png",
  "Golden Rice": "categories/south-indian.png",
  "Tandoor": "categories/tandoori-tikka.png",
  "Ice Cream": "categories/mocktails.png",
  "Special Combos": "categories/maggi-special.png",
};

export default function Menu() {
  const search = useSearch();
  const categoryFromUrl = new URLSearchParams(search).get("category") as typeof MENU_CATEGORIES[number] | null;
  const initialCategory = categoryFromUrl && (MENU_CATEGORIES as readonly string[]).includes(categoryFromUrl)
    ? categoryFromUrl
    : "Starters";
  const [activeCategory, setActiveCategory] = useState<typeof MENU_CATEGORIES[number]>(initialCategory);

  useEffect(() => {
    const cat = new URLSearchParams(search).get("category") as typeof MENU_CATEGORIES[number] | null;
    if (cat && (MENU_CATEGORIES as readonly string[]).includes(cat)) {
      setActiveCategory(cat);
    }
  }, [search]);
  const { addToCart, items: cartItems } = useCart();

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory && !item.id.startsWith('feat-')
  );

  const getCartQuantity = (id: string) => {
    return cartItems.find((item) => item.id === id)?.quantity || 0;
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent tracking-[0.2em] uppercase text-sm font-semibold mb-3 block">Discover</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6">Our Menu</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A celebration of seasonal ingredients and culinary craftsmanship.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-foreground border border-border hover:bg-muted"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
          key={activeCategory} // Force re-render for animation on tab change
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {filteredItems.map((item) => {
            const qty = getCartQuantity(item.id);
            return (
              <div 
                key={item.id} 
                className="flex flex-col sm:flex-row gap-6 bg-card rounded-2xl p-6 shadow-sm border border-border/60 hover:shadow-md transition-shadow"
              >
                <div className="sm:w-32 sm:h-32 w-full h-48 rounded-xl overflow-hidden shrink-0">
                  <img 
                    src={`${import.meta.env.BASE_URL}images/${CATEGORY_IMAGES[activeCategory] ?? "dish-placeholder.png"}`}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-2xl font-semibold pr-4">{item.name}</h3>
                    <span className="text-primary font-bold text-lg">{formatCurrency(item.price)}</span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                    {item.description}
                  </p>
                  
                  <div className="mt-auto flex justify-end">
                    <Button 
                      onClick={() => addToCart(item)}
                      variant={qty > 0 ? "outline" : "default"}
                      className={cn(
                        "rounded-full px-5 py-2 h-auto text-sm transition-all",
                        qty > 0 ? "border-primary text-primary" : ""
                      )}
                    >
                      {qty > 0 ? (
                        <>
                          <Check size={16} className="mr-2" />
                          Added ({qty})
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={16} className="mr-2" />
                          Add to Order
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </div>
  );
}
