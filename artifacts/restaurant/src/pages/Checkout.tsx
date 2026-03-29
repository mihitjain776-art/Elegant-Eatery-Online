import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { Smartphone, Truck, ArrowLeft, Loader2, CheckCircle2, IndianRupee } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency, cn } from "@/lib/utils";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid 10-digit mobile number").max(13),
  address: z.string().min(5, "Please provide a delivery address"),
  paymentMethod: z.enum(["cash_on_delivery", "upi"], {
    required_error: "Please select a payment method",
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, subtotal, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const createOrderMutation = useCreateOrder();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      address: "",
      paymentMethod: "cash_on_delivery",
    },
  });

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const onSubmit = (data: CheckoutFormValues) => {
    if (items.length === 0) return;

    createOrderMutation.mutate(
      {
        data: {
          customerName: data.customerName,
          phone: data.phone,
          address: data.address,
          paymentMethod: data.paymentMethod,
          total: parseFloat(total.toFixed(2)),
          items: items.map((item) => ({
            menuItemId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        },
      },
      {
        onSuccess: (response) => {
          setOrderId(response.id);
          setIsSuccess(true);
          clearCart();
          window.scrollTo(0, 0);
        },
        onError: (error) => {
          console.error("Order failed:", error);
        },
      }
    );
  };

  if (isSuccess) {
    return (
      <div className="pt-28 pb-16 min-h-[80vh] flex items-center justify-center bg-background px-4">
        <div className="bg-card p-8 rounded-3xl shadow-xl text-center w-full max-w-sm border border-border/50 animate-in zoom-in-95 duration-500">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-green-600" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-3">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
            Thank you, <strong>{form.getValues("customerName")}</strong>! Your order is being prepared and will be delivered soon.
          </p>
          <div className="bg-muted p-4 rounded-xl mb-6 border border-border">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Order Reference</p>
            <p className="font-mono text-xl font-bold text-foreground">#{orderId ?? "MM-001"}</p>
          </div>
          <Button onClick={() => setLocation("/")} className="w-full h-12 rounded-xl text-base">
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-display text-3xl mb-4">Your Cart is Empty</h2>
        <p className="text-muted-foreground mb-8">Add some delicious items before checking out.</p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-10 min-h-screen bg-background">
      <div className="container mx-auto px-4 max-w-lg">

        {/* Back */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={16} className="mr-1.5" />
          Back
        </button>

        <h1 className="font-display text-3xl font-bold mb-6">Checkout</h1>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

          {/* ── Delivery Details ── */}
          <section className="bg-card rounded-2xl border border-border shadow-sm p-5 space-y-4">
            <h2 className="font-semibold text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">1</span>
              Delivery Details
            </h2>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name</label>
              <Input
                {...form.register("customerName")}
                placeholder="Your name"
                className={cn("h-11 text-base", form.formState.errors.customerName ? "border-destructive" : "")}
              />
              {form.formState.errors.customerName && (
                <p className="text-destructive text-xs mt-1">{form.formState.errors.customerName.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1.5">Mobile Number</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                  +91
                </span>
                <Input
                  {...form.register("phone")}
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit number"
                  className={cn("h-11 text-base rounded-l-none", form.formState.errors.phone ? "border-destructive" : "")}
                />
              </div>
              {form.formState.errors.phone && (
                <p className="text-destructive text-xs mt-1">{form.formState.errors.phone.message}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium mb-1.5">Delivery Address</label>
              <textarea
                {...form.register("address")}
                placeholder="House no., street, area, city..."
                rows={3}
                className={cn(
                  "flex w-full rounded-md border border-input bg-background px-3 py-2.5 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none",
                  form.formState.errors.address ? "border-destructive focus-visible:ring-destructive" : ""
                )}
              />
              {form.formState.errors.address && (
                <p className="text-destructive text-xs mt-1">{form.formState.errors.address.message}</p>
              )}
            </div>
          </section>

          {/* ── Payment Method ── */}
          <section className="bg-card rounded-2xl border border-border shadow-sm p-5 space-y-3">
            <h2 className="font-semibold text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">2</span>
              Payment Method
            </h2>

            {[
              { id: "cash_on_delivery", label: "Cash on Delivery", sub: "Pay when your order arrives", icon: Truck },
              { id: "upi", label: "UPI", sub: "Google Pay, PhonePe, Paytm etc.", icon: IndianRupee },
            ].map((method) => {
              const selected = form.watch("paymentMethod") === method.id;
              return (
                <label
                  key={method.id}
                  className={cn(
                    "flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all",
                    selected
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "border-border hover:bg-muted"
                  )}
                >
                  <input
                    type="radio"
                    value={method.id}
                    {...form.register("paymentMethod")}
                    className="sr-only"
                  />
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                      selected ? "border-primary" : "border-muted-foreground/50"
                    )}
                  >
                    {selected && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                  </div>
                  <method.icon
                    size={20}
                    className={selected ? "text-primary" : "text-muted-foreground"}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{method.label}</p>
                    <p className="text-xs text-muted-foreground">{method.sub}</p>
                  </div>
                </label>
              );
            })}

            {form.formState.errors.paymentMethod && (
              <p className="text-destructive text-xs">{form.formState.errors.paymentMethod.message}</p>
            )}
          </section>

          {/* ── Order Summary ── */}
          <section className="bg-card rounded-2xl border border-border shadow-sm p-5">
            <h2 className="font-semibold text-base flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">3</span>
              Order Summary
            </h2>

            <div className="space-y-2.5 mb-4 max-h-52 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div className="flex gap-2 min-w-0">
                    <span className="text-muted-foreground font-semibold shrink-0">{item.quantity}×</span>
                    <span className="font-medium truncate">{item.name}</span>
                  </div>
                  <span className="font-semibold shrink-0 ml-2">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Taxes (8%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between font-display text-xl font-bold text-primary pt-2 border-t border-border">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </section>

          {/* ── Error ── */}
          {createOrderMutation.isError && (
            <div className="p-4 bg-destructive/10 text-destructive rounded-xl text-sm border border-destructive/20">
              Failed to place order. Please try again.
            </div>
          )}

          {/* ── Place Order ── */}
          <Button
            type="submit"
            className="w-full h-14 text-lg rounded-xl shadow-lg"
            disabled={createOrderMutation.isPending}
          >
            {createOrderMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Placing Order...
              </>
            ) : (
              `Place Order • ${formatCurrency(total)}`
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground pb-4">
            By placing this order you agree to our Terms of Service.
          </p>
        </form>
      </div>
    </div>
  );
}
