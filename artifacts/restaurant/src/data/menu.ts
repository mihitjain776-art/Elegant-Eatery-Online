export interface MenuItem {
  id: string;
  category: string;
  subcategory?: string;
  name: string;
  price: number;
}

export function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export const MENU_CATEGORIES = [
  "Beverages",
  "Maggi Special",
  "Italian Cafe",
  "Tandoori Tikka",
  "South Indian",
  "Desi Snack",
  "Mocktails",
  "Sandwich & Burgers",
  "Pizzeria",
  "Pasta",
  "Shakes",
  "Desserts",
  "Soup",
  "Chinese",
  "Mini Meal",
  "Salad & Papad",
  "Raita",
  "Dal Main Course",
  "Special Paneer",
  "Indian Special",
  "Rajasthani Special",
  "Golden Rice",
  "Tandoor",
  "Ice Cream",
  "Special Combos",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export const MENU_ITEMS: MenuItem[] = [
  // BEVERAGES — HOT
  { id: "bev-h1", category: "Beverages", subcategory: "Hot", name: "Masala Tea", price: 40 },
  { id: "bev-h2", category: "Beverages", subcategory: "Hot", name: "Hot Milk", price: 40 },
  { id: "bev-h3", category: "Beverages", subcategory: "Hot", name: "Lemon Tea / Black Tea", price: 50 },
  { id: "bev-h4", category: "Beverages", subcategory: "Hot", name: "Bourn Vita Milk", price: 78 },
  { id: "bev-h5", category: "Beverages", subcategory: "Hot", name: "Hot Chocolate Milk", price: 128 },
  // BEVERAGES — COLD
  { id: "bev-c1", category: "Beverages", subcategory: "Cold", name: "Milk Rose", price: 50 },
  { id: "bev-c2", category: "Beverages", subcategory: "Cold", name: "Mineral Water", price: 20 },
  { id: "bev-c3", category: "Beverages", subcategory: "Cold", name: "Soda Bottle", price: 20 },
  { id: "bev-c4", category: "Beverages", subcategory: "Cold", name: "Masala Chaach", price: 30 },
  { id: "bev-c5s", category: "Beverages", subcategory: "Cold", name: "Fresh Lemon Water Sweet", price: 35 },
  { id: "bev-c5n", category: "Beverages", subcategory: "Cold", name: "Fresh Lemon Water Salt", price: 35 },
  { id: "bev-c6s", category: "Beverages", subcategory: "Cold", name: "Fresh Lemon Soda Sweet", price: 42 },
  { id: "bev-c6n", category: "Beverages", subcategory: "Cold", name: "Fresh Lemon Soda Salt", price: 42 },
  { id: "bev-c7s", category: "Beverages", subcategory: "Cold", name: "Lassi Lemon Soda Sweet", price: 58 },
  { id: "bev-c7n", category: "Beverages", subcategory: "Cold", name: "Lassi Lemon Soda Salt", price: 58 },
  { id: "bev-c8", category: "Beverages", subcategory: "Cold", name: "Rose Lassi", price: 68 },
  { id: "bev-c9", category: "Beverages", subcategory: "Cold", name: "Kesar Elaichi Lassi", price: 78 },
  { id: "bev-c10", category: "Beverages", subcategory: "Cold", name: "Lemon Ice Tea", price: 108 },

  // MAGGI SPECIAL
  { id: "mag1", category: "Maggi Special", name: "Plain Butter Maggi", price: 77 },
  { id: "mag2", category: "Maggi Special", name: "Cheese Butter Maggi", price: 88 },

  // ITALIAN CAFE — HOT
  { id: "it-h1", category: "Italian Cafe", subcategory: "Hot", name: "Cappuccino", price: 95 },
  { id: "it-h2", category: "Italian Cafe", subcategory: "Hot", name: "Mocha", price: 110 },
  { id: "it-h3", category: "Italian Cafe", subcategory: "Hot", name: "Cafe Latte", price: 110 },
  { id: "it-h4", category: "Italian Cafe", subcategory: "Hot", name: "Black Coffee", price: 90 },
  { id: "it-h5", category: "Italian Cafe", subcategory: "Hot", name: "Hazelnut Cappuccino", price: 120 },
  { id: "it-h6", category: "Italian Cafe", subcategory: "Hot", name: "Irish Latte", price: 120 },
  // ITALIAN CAFE — COLD
  { id: "it-c1", category: "Italian Cafe", subcategory: "Cold", name: "Cafe Frappe", price: 138 },
  { id: "it-c2", category: "Italian Cafe", subcategory: "Cold", name: "Cafe Mocha", price: 148 },
  { id: "it-c3", category: "Italian Cafe", subcategory: "Cold", name: "Iced Cafe", price: 148 },
  { id: "it-c4", category: "Italian Cafe", subcategory: "Cold", name: "Cold Coffee with Ice Cream", price: 168 },
  { id: "it-c5", category: "Italian Cafe", subcategory: "Cold", name: "Irish Cafe (Flavoured)", price: 168 },
  { id: "it-c6", category: "Italian Cafe", subcategory: "Cold", name: "Hazelnut Cafe (Flavoured)", price: 168 },
  // ITALIAN CAFE — CHOCOLATE
  { id: "it-ch1", category: "Italian Cafe", subcategory: "Chocolate", name: "Oreo Shake", price: 148 },
  { id: "it-ch2", category: "Italian Cafe", subcategory: "Chocolate", name: "Kit Kat Shake", price: 148 },
  { id: "it-ch3", category: "Italian Cafe", subcategory: "Chocolate", name: "5 Star Shake", price: 148 },
  { id: "it-ch4", category: "Italian Cafe", subcategory: "Chocolate", name: "Dairy Milk Shake", price: 148 },
  { id: "it-ch5", category: "Italian Cafe", subcategory: "Chocolate", name: "Choco Brownie Shake", price: 148 },

  // TANDOORI TIKKA
  { id: "tt1", category: "Tandoori Tikka", name: "Paneer Tikka", price: 198 },
  { id: "tt2", category: "Tandoori Tikka", name: "Soya Chaap Tikka", price: 178 },

  // SOUTH INDIAN
  { id: "si1", category: "South Indian", name: "Idli Sambhar (3 pcs)", price: 138 },
  { id: "si2", category: "South Indian", name: "Vada Sambhar (4 pcs)", price: 148 },
  { id: "si3", category: "South Indian", name: "Masala Idli (3 pcs)", price: 128 },

  // DESI SNACK
  { id: "ds1", category: "Desi Snack", name: "French Fries", price: 118 },
  { id: "ds2", category: "Desi Snack", name: "Peri Peri Fries", price: 138 },
  { id: "ds3a", category: "Desi Snack", name: "Aloo Pakoda", price: 118 },
  { id: "ds3b", category: "Desi Snack", name: "Pyaz Pakoda", price: 118 },
  { id: "ds3c", category: "Desi Snack", name: "Mix Veg Pakoda", price: 118 },
  { id: "ds4", category: "Desi Snack", name: "Paneer Pakoda", price: 148 },
  { id: "ds5", category: "Desi Snack", name: "Chilli Chana Chaat", price: 138 },
  { id: "ds6", category: "Desi Snack", name: "Hara Bhara Kabab", price: 158 },

  // MOCKTAILS
  { id: "mo1", category: "Mocktails", name: "Virgin Mojito", price: 99 },
  { id: "mo2", category: "Mocktails", name: "Blue Lagoon", price: 99 },
  { id: "mo3", category: "Mocktails", name: "Masala Cold Drink", price: 99 },
  { id: "mo4", category: "Mocktails", name: "Green Mint Mojito", price: 99 },
  { id: "mo5", category: "Mocktails", name: "Watermelon Mojito", price: 99 },
  { id: "mo6", category: "Mocktails", name: "Spiced Jamun", price: 99 },

  // SANDWICH & BURGERS
  { id: "sb1", category: "Sandwich & Burgers", name: "Veg. Burger", price: 68 },
  { id: "sb2", category: "Sandwich & Burgers", name: "Veg. Cheese Burger", price: 88 },
  { id: "sb3", category: "Sandwich & Burgers", name: "Double Cheese Burger", price: 102 },
  { id: "sb4", category: "Sandwich & Burgers", name: "Veg. Sandwich", price: 68 },
  { id: "sb5", category: "Sandwich & Burgers", name: "Veg. Cheese Sandwich", price: 88 },
  { id: "sb6", category: "Sandwich & Burgers", name: "Veg. Cheese Grilled Sandwich", price: 102 },
  { id: "sb7", category: "Sandwich & Burgers", name: "Veg. Club Sandwich", price: 122 },
  { id: "sb8", category: "Sandwich & Burgers", name: "Cheese Garlic Bread", price: 102 },
  { id: "sb9", category: "Sandwich & Burgers", name: "Butter Toast", price: 60 },
  { id: "sb10", category: "Sandwich & Burgers", name: "Bread Butter", price: 40 },

  // PIZZERIA
  { id: "pz1", category: "Pizzeria", name: "Cheese Pizza", price: 182 },
  { id: "pz2", category: "Pizzeria", name: "Veg. Cheese Pizza", price: 193 },
  { id: "pz3", category: "Pizzeria", name: "OTC Pizza", price: 202 },
  { id: "pz4", category: "Pizzeria", name: "Corn Feast Pizza", price: 202 },
  { id: "pz5", category: "Pizzeria", name: "Margherita Pizza", price: 202 },
  { id: "pz6", category: "Pizzeria", name: "Paneer Pizza", price: 222 },
  { id: "pz7", category: "Pizzeria", name: "Peri Peri Pizza", price: 222 },
  { id: "pz8", category: "Pizzeria", name: "Mushroom Paneer Pizza", price: 242 },
  { id: "pz9", category: "Pizzeria", name: "Five Topping Pizza", price: 252 },

  // PASTA
  { id: "pa1", category: "Pasta", name: "Red Sauce Pasta", price: 148 },
  { id: "pa2", category: "Pasta", name: "Pink Corn Pasta", price: 168 },
  { id: "pa3", category: "Pasta", name: "White Sauce Pasta", price: 168 },

  // SHAKES
  { id: "sh1", category: "Shakes", name: "Pineapple", price: 138 },
  { id: "sh2", category: "Shakes", name: "Strawberry", price: 138 },
  { id: "sh3", category: "Shakes", name: "Butter Scotch", price: 138 },
  { id: "sh4", category: "Shakes", name: "Vanilla", price: 138 },
  { id: "sh5", category: "Shakes", name: "Kesar Badam", price: 138 },
  { id: "sh6", category: "Shakes", name: "Black Currant", price: 138 },
  { id: "sh7", category: "Shakes", name: "Chocolate", price: 138 },
  { id: "sh8", category: "Shakes", name: "Banana", price: 138 },
  { id: "sh9", category: "Shakes", name: "Rose", price: 138 },
  { id: "sh10", category: "Shakes", name: "Kesar Elaichi", price: 138 },

  // DESSERTS
  { id: "de1", category: "Desserts", name: "Hot Chocolate Brownie (with Ice Cream)", price: 148 },

  // SOUP
  { id: "so1", category: "Soup", name: "Cream of Tomato", price: 99 },
  { id: "so2", category: "Soup", name: "Veg. Hot N Sour", price: 99 },

  // CHINESE
  { id: "ch1", category: "Chinese", name: "Veg. Halka Noodle", price: 128 },
  { id: "ch2", category: "Chinese", name: "Veg. Chowmein", price: 128 },
  { id: "ch3", category: "Chinese", name: "Schezwan Noodle", price: 138 },
  { id: "ch4", category: "Chinese", name: "Chilli Garlic Noodle", price: 138 },
  { id: "ch5", category: "Chinese", name: "Veg. Manchurian (Dry/Gravy)", price: 148 },
  { id: "ch6", category: "Chinese", name: "Chilli Garlic Potato", price: 148 },
  { id: "ch7", category: "Chinese", name: "Crispy Corn Potato", price: 148 },
  { id: "ch8", category: "Chinese", name: "Veg. Spring Roll", price: 158 },
  { id: "ch9", category: "Chinese", name: "Honey Chilli Potato", price: 158 },
  { id: "ch10", category: "Chinese", name: "Chilli Soya Chaap (Dry/Gravy)", price: 158 },
  { id: "ch11", category: "Chinese", name: "Paneer 65", price: 198 },
  { id: "ch12", category: "Chinese", name: "Chilli Paneer (Dry/Gravy)", price: 198 },

  // MINI MEAL
  { id: "mm1", category: "Mini Meal", name: "Puri + Chana Masala + Boondi Rayta", price: 138 },
  { id: "mm2", category: "Mini Meal", name: "Chola Bhatura + Boondi Rayta", price: 138 },
  { id: "mm3", category: "Mini Meal", name: "Paraantha + Chana Masala + Boondi Rayta", price: 138 },
  { id: "mm4", category: "Mini Meal", name: "Paraanthe (Aloo/Pyaaz/Gobhi/Mooli/Mix Veg/Paneer)", price: 138 },
  { id: "mm5", category: "Mini Meal", name: "Veg Momos Steam/Fried (10 pcs)", price: 138 },

  // SALAD & PAPAD
  { id: "sl1", category: "Salad & Papad", name: "Onion Salad", price: 40 },
  { id: "sl2", category: "Salad & Papad", name: "Green Salad", price: 55 },
  { id: "sl3", category: "Salad & Papad", name: "Green Chilly Fry", price: 40 },
  { id: "sl4", category: "Salad & Papad", name: "Kuchumber Salad", price: 60 },
  { id: "sl5", category: "Salad & Papad", name: "Roasted Papad", price: 25 },
  { id: "sl6", category: "Salad & Papad", name: "Roasted Masala Papad", price: 35 },
  { id: "sl7", category: "Salad & Papad", name: "Fry Masala Papad", price: 45 },

  // RAITA
  { id: "ra1", category: "Raita", name: "Plain Dahi", price: 59 },
  { id: "ra2a", category: "Raita", name: "Bundi Raita", price: 79 },
  { id: "ra2b", category: "Raita", name: "Veg. Raita", price: 79 },
  { id: "ra3a", category: "Raita", name: "Pineapple Raita", price: 98 },
  { id: "ra3b", category: "Raita", name: "Fruit Raita", price: 98 },

  // DAL MAIN COURSE
  { id: "dal1", category: "Dal Main Course", name: "Dal Fry", price: 118 },
  { id: "dal2", category: "Dal Main Course", name: "Dal Tadka", price: 128 },
  { id: "dal3", category: "Dal Main Course", name: "Dal Handi", price: 138 },
  { id: "dal4", category: "Dal Main Course", name: "Dal Makhni", price: 158 },
  { id: "dal5", category: "Dal Main Course", name: "Dal Dhaba Style (Mustard Oil)", price: 168 },

  // SPECIAL PANEER
  { id: "sp1", category: "Special Paneer", name: "Palak Paneer", price: 218 },
  { id: "sp2", category: "Special Paneer", name: "Mutter Paneer", price: 238 },
  { id: "sp3", category: "Special Paneer", name: "Paneer Butter Masala", price: 258 },
  { id: "sp4", category: "Special Paneer", name: "Shahi Paneer", price: 258 },
  { id: "sp5", category: "Special Paneer", name: "Kadhai Paneer", price: 258 },
  { id: "sp6", category: "Special Paneer", name: "Paneer Lababdar", price: 278 },
  { id: "sp7", category: "Special Paneer", name: "Paneer Tikka Masala", price: 288 },
  { id: "sp8", category: "Special Paneer", name: "Paneer Bhurji", price: 298 },
  { id: "sp9", category: "Special Paneer", name: "Paneer Mughali", price: 318 },
  { id: "sp10", category: "Special Paneer", name: "Rajasthani Special Paneer", price: 328 },

  // INDIAN SPECIAL
  { id: "is1", category: "Indian Special", name: "Dum Aloo Punjabi", price: 198 },
  { id: "is2", category: "Indian Special", name: "Soya Chaap Masala", price: 198 },
  { id: "is3", category: "Indian Special", name: "Corn Palak", price: 228 },
  { id: "is4", category: "Indian Special", name: "Vegetable Kofta", price: 198 },
  { id: "is5", category: "Indian Special", name: "Mix Vegetable", price: 198 },
  { id: "is6", category: "Indian Special", name: "Malai Kofta", price: 218 },
  { id: "is7", category: "Indian Special", name: "Malai Kofta White", price: 248 },
  { id: "is8", category: "Indian Special", name: "Mushroom Masala", price: 218 },
  { id: "is9", category: "Indian Special", name: "Mushroom Mutter", price: 228 },
  { id: "is10", category: "Indian Special", name: "Kaju Curry", price: 308 },
  { id: "is11", category: "Indian Special", name: "Cheese Butter Masala", price: 328 },

  // RAJASTHANI SPECIAL
  { id: "rs1", category: "Rajasthani Special", name: "Dahi Fry", price: 118 },
  { id: "rs2", category: "Rajasthani Special", name: "Sev Tamater", price: 138 },
  { id: "rs3", category: "Rajasthani Special", name: "Sev Doodh Malai", price: 158 },
  { id: "rs4", category: "Rajasthani Special", name: "Jeera Aloo", price: 158 },
  { id: "rs5", category: "Rajasthani Special", name: "Aloo Gobhi", price: 168 },
  { id: "rs6", category: "Rajasthani Special", name: "Chana Masala", price: 178 },
  { id: "rs7", category: "Rajasthani Special", name: "Besan Gatta Masala", price: 178 },
  { id: "rs8", category: "Rajasthani Special", name: "Rajasthani Aloo Pyaj", price: 188 },
  { id: "rs9", category: "Rajasthani Special", name: "Veg. Jaipuri", price: 198 },
  { id: "rs10", category: "Rajasthani Special", name: "Gobhi Adraki (Seasonal)", price: 158 },
  { id: "rs11", category: "Rajasthani Special", name: "Methi Malai Mutter", price: 218 },
  { id: "rs12", category: "Rajasthani Special", name: "Malai Pyaaj", price: 228 },

  // GOLDEN RICE
  { id: "gr1", category: "Golden Rice", name: "Plain Rice", price: 98 },
  { id: "gr2", category: "Golden Rice", name: "Jeera Rice", price: 108 },
  { id: "gr3a", category: "Golden Rice", name: "Veg Pulao", price: 128 },
  { id: "gr3b", category: "Golden Rice", name: "Peas Pulao", price: 128 },
  { id: "gr4", category: "Golden Rice", name: "Paneer Pulao", price: 148 },
  { id: "gr5", category: "Golden Rice", name: "Kashmiri Pulao", price: 148 },
  { id: "gr6", category: "Golden Rice", name: "Veg. Biryani", price: 168 },
  { id: "gr7", category: "Golden Rice", name: "Butter Khichdi", price: 158 },
  { id: "gr8", category: "Golden Rice", name: "Veg. Fried Rice", price: 168 },
  { id: "gr9", category: "Golden Rice", name: "Schezwan Fried Rice", price: 178 },
  { id: "gr10", category: "Golden Rice", name: "Veg. Hyderabadi Biryani", price: 188 },
  { id: "gr11", category: "Golden Rice", name: "Mushroom Fried Rice", price: 198 },

  // TANDOOR
  { id: "tan1", category: "Tandoor", name: "Tandoori Roti Plain", price: 18 },
  { id: "tan2", category: "Tandoor", name: "Tandoori Roti Desi Ghee", price: 24 },
  { id: "tan3", category: "Tandoor", name: "Tawa Roti Plain", price: 18 },
  { id: "tan4", category: "Tandoor", name: "Tawa Roti Desi Ghee", price: 24 },
  { id: "tan5", category: "Tandoor", name: "Jungali Roti", price: 68 },
  { id: "tan6", category: "Tandoor", name: "Laccha Paratha", price: 68 },
  { id: "tan7", category: "Tandoor", name: "Tawa Paratha", price: 68 },
  { id: "tan8", category: "Tandoor", name: "Missi Roti", price: 55 },
  { id: "tan9", category: "Tandoor", name: "Plain Naan", price: 55 },
  { id: "tan10", category: "Tandoor", name: "Butter Naan", price: 78 },
  { id: "tan11", category: "Tandoor", name: "Garlic Naan", price: 98 },
  { id: "tan12", category: "Tandoor", name: "Cheese Garlic Naan", price: 118 },
  { id: "tan13a", category: "Tandoor", name: "Aloo Stuff Paratha", price: 88 },
  { id: "tan13b", category: "Tandoor", name: "Pyaz Stuff Paratha", price: 88 },
  { id: "tan13c", category: "Tandoor", name: "Gobhi Stuff Paratha", price: 88 },
  { id: "tan13d", category: "Tandoor", name: "Mooli Stuff Paratha", price: 88 },
  { id: "tan13e", category: "Tandoor", name: "Mix Veg Stuff Paratha", price: 88 },
  { id: "tan13f", category: "Tandoor", name: "Aloo Stuff Naan", price: 88 },
  { id: "tan13g", category: "Tandoor", name: "Pyaz Stuff Naan", price: 88 },
  { id: "tan13h", category: "Tandoor", name: "Gobhi Stuff Naan", price: 88 },
  { id: "tan13i", category: "Tandoor", name: "Mooli Stuff Naan", price: 88 },
  { id: "tan13j", category: "Tandoor", name: "Mix Veg Stuff Naan", price: 88 },
  { id: "tan14a", category: "Tandoor", name: "Paneer Stuff Paratha", price: 98 },
  { id: "tan14b", category: "Tandoor", name: "Paneer Stuff Naan", price: 98 },
  { id: "tan15", category: "Tandoor", name: "Amul Butter Tikiya (20g)", price: 20 },

  // ICE CREAM
  { id: "ic1a", category: "Ice Cream", name: "Vanilla Ice Cream", price: 40 },
  { id: "ic1b", category: "Ice Cream", name: "Strawberry Ice Cream", price: 40 },
  { id: "ic2a", category: "Ice Cream", name: "Butter Scotch Ice Cream", price: 60 },
  { id: "ic2b", category: "Ice Cream", name: "Chocolate Ice Cream", price: 60 },
  { id: "ic3a", category: "Ice Cream", name: "Mango Ice Cream", price: 60 },
  { id: "ic3b", category: "Ice Cream", name: "Pineapple Ice Cream", price: 60 },
  { id: "ic4a", category: "Ice Cream", name: "American Nuts Ice Cream", price: 60 },
  { id: "ic4b", category: "Ice Cream", name: "Kaju Kishmish Ice Cream", price: 60 },
  { id: "ic5a", category: "Ice Cream", name: "Kesar Pista Ice Cream", price: 60 },
  { id: "ic5b", category: "Ice Cream", name: "Rajbhog Ice Cream", price: 60 },
  { id: "ic6a", category: "Ice Cream", name: "Tutti Frutti Ice Cream", price: 60 },
  { id: "ic6b", category: "Ice Cream", name: "Black Currant Ice Cream", price: 60 },

  // SPECIAL COMBOS
  { id: "sc1", category: "Special Combos", name: "Chinese Platter — Manchurian + Fried Rice + Chilli Paneer Chowmein + Fries", price: 199 },
  { id: "sc2", category: "Special Combos", name: "Paneer B. Masala + Dal Fry + Jeera Rice + Tawa Roti (4) + Salad + Chaach", price: 199 },
  { id: "sc3", category: "Special Combos", name: "Paneer B. Masala + Mix Veg + Dal Tadka + P. Pulao + Laccha + B. Naan + Raita + Papad + Chaach", price: 249 },
];
