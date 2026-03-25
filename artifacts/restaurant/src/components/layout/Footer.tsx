import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold text-accent tracking-widest uppercase">La Maison</h3>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              A timeless culinary experience blending classic techniques with modern elegance. Join us for a memorable evening.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold mb-4">Contact</h4>
            <div className="text-secondary-foreground/70 text-sm space-y-2">
              <p>123 Culinary Avenue, Food District</p>
              <p>New York, NY 10001</p>
              <p className="pt-2 text-accent">reservations@lamaison.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold mb-4">Hours</h4>
            <div className="text-secondary-foreground/70 text-sm space-y-2">
              <p><span className="w-24 inline-block font-medium">Mon - Thu:</span> 5:00 PM - 10:00 PM</p>
              <p><span className="w-24 inline-block font-medium">Fri - Sat:</span> 5:00 PM - 11:30 PM</p>
              <p><span className="w-24 inline-block font-medium">Sunday:</span> 4:00 PM - 9:00 PM</p>
            </div>
          </div>
          
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-secondary-foreground/50">
          <p>&copy; {new Date().getFullYear()} La Maison Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
