import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { CreditCard, Banknote, Truck, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency, cn } from "@/lib/utils";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  address: z.string().min(10, "Please provide a complete delivery address"),
  paymentMethod: z.enum(["credit_card", "debit_card", "cash_on_delivery"], {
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
      address: "",
      paymentMethod: "credit_card",
    },
  });

  const tax = subtotal * 0.08; // 8% placeholder tax
  const total = subtotal + tax;

  const onSubmit = (data: CheckoutFormValues) => {
    if (items.length === 0) return;

    createOrderMutation.mutate({
      data: {
        customerName: data.customerName,
        address: data.address,
        paymentMethod: data.paymentMethod,
        total: parseFloat(total.toFixed(2)),
        items: items.map(item => ({
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      }
    }, {
      onSuccess: (response) => {
        setOrderId(response.id);
        setIsSuccess(true);
        clearCart();
        window.scrollTo(0,0);
      },
      onError: (error) => {
        console.error("Order failed:", error);
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-24 min-h-[80vh] flex items-center justify-center bg-background px-4">
        <div className="bg-card p-10 rounded-3xl shadow-xl text-center max-w-lg w-full border border-border/50 animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h1 className="font-display text-4xl font-bold mb-4">Order Confirmed</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your order, <strong>{form.getValues("customerName")}</strong>. Your elegant meal is being prepared and will be delivered to your address shortly.
          </p>
          <div className="bg-muted p-4 rounded-xl mb-8 border border-border">
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-1">Order Reference</p>
            <p className="font-mono text-xl font-bold text-foreground">#{orderId || 'LM-9942'}</p>
          </div>
          <Button 
            onClick={() => setLocation("/")}
            className="w-full h-12 rounded-xl text-lg"
          >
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
        <p className="text-muted-foreground mb-8">Add some delicious items from our menu before checking out.</p>
        <Button onClick={() => setLocation("/menu")}>Browse Menu</Button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <button 
          onClick={() => setLocation("/menu")}
          className="flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Menu
        </button>

        <h1 className="font-display text-4xl font-bold mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Form Column */}
          <div className="lg:col-span-7">
            <form id="checkout-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Details Section */}
              <section className="bg-card p-6 md:p-8 rounded-2xl shadow-sm border border-border">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">1</span>
                  Delivery Details
                </h2>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input 
                      {...form.register("customerName")}
                      placeholder="e.g., Jane Doe"
                      className={form.formState.errors.customerName ? "border-destructive" : ""}
                    />
                    {form.formState.errors.customerName && (
                      <p className="text-destructive text-sm mt-1">{form.formState.errors.customerName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Delivery Address</label>
                    <textarea 
                      {...form.register("address")}
                      placeholder="Street address, apartment, city, zip code..."
                      className={cn(
                        "flex w-full rounded-md border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[100px] resize-none",
                        form.formState.errors.address ? "border-destructive focus-visible:ring-destructive" : ""
                      )}
                    />
                    {form.formState.errors.address && (
                      <p className="text-destructive text-sm mt-1">{form.formState.errors.address.message}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section className="bg-card p-6 md:p-8 rounded-2xl shadow-sm border border-border">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">2</span>
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {[
                    { id: "credit_card", label: "Credit Card", icon: CreditCard },
                    { id: "debit_card", label: "Debit Card", icon: Banknote },
                    { id: "cash_on_delivery", label: "Cash on Delivery", icon: Truck },
                  ].map((method) => (
                    <label 
                      key={method.id}
                      className={cn(
                        "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                        form.watch("paymentMethod") === method.id 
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
                      <div className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center mr-4",
                        form.watch("paymentMethod") === method.id ? "border-primary" : "border-muted-foreground"
                      )}>
                        {form.watch("paymentMethod") === method.id && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                      </div>
                      <method.icon className={cn("mr-3", form.watch("paymentMethod") === method.id ? "text-primary" : "text-muted-foreground")} size={20} />
                      <span className="font-medium">{method.label}</span>
                    </label>
                  ))}
                  {form.formState.errors.paymentMethod && (
                    <p className="text-destructive text-sm mt-2">{form.formState.errors.paymentMethod.message}</p>
                  )}
                </div>
              </section>

            </form>
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-5">
            <div className="bg-card p-6 md:p-8 rounded-2xl shadow-lg border border-border/50 sticky top-28">
              <h2 className="font-display text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div className="flex gap-3">
                      <span className="font-semibold text-muted-foreground">{item.quantity}x</span>
                      <span className="font-medium line-clamp-1">{item.name}</span>
                    </div>
                    <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes (8%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between font-display text-2xl font-bold text-primary pt-4 border-t border-border">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              {createOrderMutation.isError && (
                <div className="p-4 mb-6 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/20">
                  Failed to place order. Please try again or check connection.
                </div>
              )}

              <Button 
                type="submit" 
                form="checkout-form"
                className="w-full h-14 text-lg rounded-xl shadow-lg"
                disabled={createOrderMutation.isPending}
              >
                {createOrderMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Place Order • ${formatCurrency(total)}`
                )}
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                By placing this order, you agree to our Terms of Service.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
