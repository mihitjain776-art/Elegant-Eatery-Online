export interface MenuItem {
  id: string;
  category: "Starters" | "Pizza" | "Thali" | "Desserts" | "Drinks";
  name: string;
  description: string;
  price: number;
}

export const MENU_CATEGORIES = ["Starters", "Pizza", "Thali", "Desserts", "Drinks"] as const;

export const MENU_ITEMS: MenuItem[] = [
  { id: 's1', category: 'Starters', name: 'Bruschetta al Pomodoro', description: 'Toasted artisan bread topped with heirloom tomatoes, garlic, fresh basil, and extra virgin olive oil.', price: 149 },
  { id: 's2', category: 'Starters', name: 'Velouté de Champignons', description: 'Silky wild mushroom soup drizzled with truffle oil and served with a gruyère crouton.', price: 129 },
  { id: 's3', category: 'Starters', name: 'Burrata e Prosciutto', description: 'Fresh creamy burrata, thinly sliced prosciutto di Parma, fig balsamic reduction, and micro arugula.', price: 199 },
  { id: 's4', category: 'Starters', name: 'Fritto Misto', description: 'Lightly dusted calamari and wild shrimp, flash-fried and served with a charred lemon aioli.', price: 219 },

  { id: 'm1', category: 'Pizza', name: 'Margherita Pizza', description: 'Classic stone-baked pizza with San Marzano tomato sauce, fresh mozzarella, and hand-torn basil leaves.', price: 249 },
  { id: 'm2', category: 'Pizza', name: 'Pepperoni Pizza', description: 'Generous slices of spicy pepperoni over a rich tomato base with melted mozzarella and oregano.', price: 299 },
  { id: 'm3', category: 'Pizza', name: 'Paneer Tikka Pizza', description: 'Tandoor-marinated paneer tikka, bell peppers, and onions on a spiced tomato base with cheese.', price: 279 },
  { id: 'm4', category: 'Pizza', name: 'BBQ Chicken Pizza', description: 'Smoky BBQ chicken, caramelised onions, jalapeños, and mozzarella on a tangy BBQ sauce base.', price: 319 },
  { id: 'm5', category: 'Pizza', name: 'Farmhouse Pizza', description: 'Fresh garden vegetables — capsicum, mushrooms, baby corn, and olives — on a herb-infused tomato sauce.', price: 259 },

  { id: 'th1', category: 'Thali', name: 'Rajasthani Thali', description: 'A royal spread of dal baati churma, gatte ki sabzi, ker sangri, bajra roti, rice, and chutneys.', price: 299 },
  { id: 'th2', category: 'Thali', name: 'Veg Thali', description: 'A wholesome platter of dal makhani, paneer sabzi, jeera rice, phulkas, raita, salad, and achaar.', price: 199 },
  { id: 'th3', category: 'Thali', name: 'Special Mannat Thali', description: 'Chef\'s special full thali with 2 sabzis, dal, rice, 4 rotis, kheer, papad, pickle, and salad.', price: 349 },
  { id: 'th4', category: 'Thali', name: 'Mini Thali', description: 'A lighter thali with one sabzi, dal tadka, rice, 2 rotis, and raita — perfect for a quick meal.', price: 149 },

  { id: 'd1', category: 'Desserts', name: 'Tiramisu Classico', description: 'Espresso-soaked savoiardi, whipped mascarpone cream, and dusted with dark valrhona cocoa.', price: 179 },
  { id: 'd2', category: 'Desserts', name: 'Crème Brûlée à la Vanille', description: 'Madagascar vanilla bean custard beneath a perfect caramelized sugar crust.', price: 159 },
  { id: 'd3', category: 'Desserts', name: 'Moelleux au Chocolat', description: 'Warm dark chocolate lava cake served alongside artisanal pistachio gelato.', price: 199 },

  { id: 'dr1', category: 'Drinks', name: 'Sweet Lassi', description: 'Thick and creamy chilled yogurt drink blended with sugar and a hint of cardamom.', price: 79 },
  { id: 'dr2', category: 'Drinks', name: 'Masala Chaas', description: 'Spiced buttermilk with roasted cumin, fresh ginger, mint, and rock salt.', price: 59 },
  { id: 'dr3', category: 'Drinks', name: 'Fresh Lime Soda', description: 'Zesty fresh lime juice topped with chilled soda — available sweet, salty, or mixed.', price: 69 },
  { id: 'dr4', category: 'Drinks', name: 'Mango Shake', description: 'Rich and creamy Alphonso mango blended with chilled milk and a scoop of vanilla ice cream.', price: 99 },
  { id: 'dr5', category: 'Drinks', name: 'Cold Coffee', description: 'Freshly brewed strong coffee shaken with milk, ice, and sugar — served in a chilled glass.', price: 89 },

  { id: 'feat-pizza', category: 'Pizza', name: 'Pizzas', description: 'Stone-baked pizzas crafted with a perfectly crispy crust, rich tomato sauce, and your choice of classic or signature toppings.', price: 249 },
  { id: 'feat-thali', category: 'Thali', name: 'Thali', description: 'A wholesome Indian platter featuring dal, sabzi, rice, roti, raita, and achaar — a complete and satisfying meal.', price: 199 },
  { id: 'feat-drinks', category: 'Drinks', name: 'Drinks', description: 'Refreshing beverages from chilled lassi and fresh juices to cold drinks — the perfect complement to your meal.', price: 99 },
];
