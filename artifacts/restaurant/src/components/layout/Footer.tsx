export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold text-accent tracking-widest uppercase">Mannat Dhaba</h3>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              A timeless culinary experience blending classic techniques with modern elegance. Join us for a memorable meal.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold mb-4">Contact</h4>
            <div className="text-secondary-foreground/70 text-sm space-y-2">
              <p>Karshi Mandi Circle, Kekri</p>
              <p>Ajmer, Rajasthan</p>
              <p className="pt-2 text-accent">info@mannatdhaba.in</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xl font-semibold mb-4">Hours</h4>
            <div className="text-secondary-foreground/70 text-sm space-y-2">
              <p><span className="w-24 inline-block font-medium">Morning:</span> 10:00 AM</p>
              <p><span className="w-24 inline-block font-medium">Evening:</span> 11:00 PM</p>
              <p className="pt-1 text-secondary-foreground/50 text-xs">Open every day</p>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-secondary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Mannat Dhaba. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
