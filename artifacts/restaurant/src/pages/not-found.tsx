import { Link } from "wouter";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mb-8">
        <h1 className="font-display text-8xl md:text-9xl font-bold text-primary opacity-20">404</h1>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-2">Page Not Found</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          The table you are looking for seems to be unavailable. Let's get you back to the dining room.
        </p>
      </div>
      <Link href="/">
        <Button size="lg" className="rounded-full">Return Home</Button>
      </Link>
    </div>
  );
}
