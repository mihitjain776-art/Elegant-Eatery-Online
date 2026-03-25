export interface MenuItem {
  id: string;
  category: "Starters" | "Mains" | "Desserts" | "Drinks";
  name: string;
  description: string;
  price: number;
}

export const MENU_CATEGORIES = ["Starters", "Mains", "Desserts", "Drinks"] as const;

export const MENU_ITEMS: MenuItem[] = [
  { id: 's1', category: 'Starters', name: 'Bruschetta al Pomodoro', description: 'Toasted artisan bread topped with heirloom tomatoes, garlic, fresh basil, and extra virgin olive oil.', price: 149 },
  { id: 's2', category: 'Starters', name: 'Velouté de Champignons', description: 'Silky wild mushroom soup drizzled with truffle oil and served with a gruyère crouton.', price: 129 },
  { id: 's3', category: 'Starters', name: 'Burrata e Prosciutto', description: 'Fresh creamy burrata, thinly sliced prosciutto di Parma, fig balsamic reduction, and micro arugula.', price: 199 },
  { id: 's4', category: 'Starters', name: 'Fritto Misto', description: 'Lightly dusted calamari and wild shrimp, flash-fried and served with a charred lemon aioli.', price: 219 },
  
  { id: 'm1', category: 'Mains', name: 'Saumon Sauvage Rôti', description: 'Wood-fired wild king salmon, braised asparagus, saffron potato purée, and a delicate lemon-dill beurre blanc.', price: 349 },
  { id: 'm2', category: 'Mains', name: 'Côte de Bœuf', description: 'Dry-aged bone-in ribeye, confit garlic pommes purée, haricots verts, and a rich sauce bordelaise.', price: 599 },
  { id: 'm3', category: 'Mains', name: 'Poulet aux Morilles', description: 'Pan-seared organic chicken breast, wild morel mushrooms, shallots, and a luscious marsala cream sauce.', price: 299 },
  { id: 'm4', category: 'Mains', name: 'Pappardelle Tartufate', description: 'Hand-cut ribbon pasta, shaved black truffle, parmigiano-reggiano, and cracked black pepper.', price: 259 },
  { id: 'm5', category: 'Mains', name: 'Risotto de Saison', description: 'Creamy acquerello rice, roasted heirloom squash, mascarpone, and crispy sage.', price: 249 },
  
  { id: 'd1', category: 'Desserts', name: 'Tiramisu Classico', description: 'Espresso-soaked savoiardi, whipped mascarpone cream, and dusted with dark valrhona cocoa.', price: 179 },
  { id: 'd2', category: 'Desserts', name: 'Crème Brûlée à la Vanille', description: 'Madagascar vanilla bean custard beneath a perfect caramelized sugar crust.', price: 159 },
  { id: 'd3', category: 'Desserts', name: 'Moelleux au Chocolat', description: 'Warm dark chocolate lava cake served alongside artisanal pistachio gelato.', price: 199 },
  
  { id: 'dr1', category: 'Drinks', name: 'Eau Minérale', description: 'Sparkling mineral water (750ml).', price: 79 },
  { id: 'dr2', category: 'Drinks', name: 'Vin Rouge Maison', description: 'A robust, velvety Cabernet Sauvignon from our private cellar (Glass).', price: 199 },
  { id: 'dr3', category: 'Drinks', name: 'Vin Blanc Maison', description: 'A crisp, oak-aged Chardonnay with notes of orchard fruit (Glass).', price: 179 },
  { id: 'dr4', category: 'Drinks', name: 'Artisan Espresso', description: 'Freshly pulled double shot of our signature dark roast.', price: 69 },

  { id: 'feat-pizza', category: 'Mains', name: 'Pizzas', description: 'Stone-baked pizzas crafted with a perfectly crispy crust, rich tomato sauce, and your choice of classic or signature toppings.', price: 249 },
  { id: 'feat-thali', category: 'Mains', name: 'Thali', description: 'A wholesome Indian platter featuring dal, sabzi, rice, roti, raita, and achaar — a complete and satisfying meal.', price: 199 },
  { id: 'feat-drinks', category: 'Drinks', name: 'Drinks', description: 'Refreshing beverages from chilled lassi and fresh juices to cold drinks — the perfect complement to your meal.', price: 99 },
];
