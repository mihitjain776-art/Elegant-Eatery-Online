import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { Truck, ArrowLeft, Loader2, CheckCircle2, IndianRupee, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency, cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";
import { UI } from "@/data/translations";

const UPI_DISCOUNT = 0.10;
const WHATSAPP_NUMBER = "919588257699";

function buildWhatsAppMessage(
  orderId: number | null,
  data: { customerName: string; phone: string; address: string; paymentMethod: string },
  items: { name: string; quantity: number; price: number }[],
  subtotal: number,
  discountAmount: number,
  total: number
): string {
  const payLabel = data.paymentMethod === "upi" ? "UPI" : "Cash on Delivery";
  const itemLines = items
    .map((i) => `  • ${i.name} × ${i.quantity}  ₹${(i.price * i.quantity).toFixed(2)}`)
    .join("\n");

  const discountLine =
    discountAmount > 0
      ? `\n💸 UPI Discount (10%): -₹${discountAmount.toFixed(2)}`
      : "";

  return (
    `🍽️ *NEW ORDER — Mannat Dhaba*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `🔖 Order #${orderId ?? "—"}\n\n` +
    `👤 *Customer*: ${data.customerName}\n` +
    `📞 *Phone*: +91 ${data.phone}\n` +
    `📍 *Address*: ${data.address}\n` +
    `💳 *Payment*: ${payLabel}\n\n` +
    `🛒 *Items*:\n${itemLines}\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `Subtotal: ₹${subtotal.toFixed(2)}${discountLine}\n` +
    `✅ *Total: ₹${total.toFixed(2)}*`
  );
}

export default function Checkout() {
  const { lang } = useLang();
  const t = UI[lang];

  const schema = useMemo(
    () =>
      z.object({
        customerName: z.string().min(2, t.nameError),
        phone: z.string().min(10, t.phoneError).max(13),
        address: z.string().min(5, t.addressError),
        paymentMethod: z.enum(["cash_on_delivery", "upi"], {
          required_error: t.paymentError,
        }),
      }),
    [lang]
  );

  type CheckoutFormValues = z.infer<typeof schema>;

  const [, setLocation] = useLocation();
  const { items, subtotal, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const createOrderMutation = useCreateOrder();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      customerName: "",
      phone: "",
      address: "",
      paymentMethod: "cash_on_delivery",
    },
  });

  const paymentMethod = form.watch("paymentMethod");
  const isUpi = paymentMethod === "upi";
  const discountAmount = isUpi ? subtotal * UPI_DISCOUNT : 0;
  const total = subtotal - discountAmount;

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
          const newOrderId = response.id;
          setOrderId(newOrderId);
          setIsSuccess(true);
          clearCart();
          window.scrollTo(0, 0);

          const msg = buildWhatsAppMessage(
            newOrderId,
            data,
            items,
            subtotal,
            discountAmount,
            total
          );
          const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
          window.open(waUrl, "_blank", "noopener,noreferrer");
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
          <h1 className="font-display text-3xl font-bold mb-3">{t.orderConfirmed}</h1>
          <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
            {lang === "hi"
              ? <>धन्यवाद, <strong>{form.getValues("customerName")}</strong>! {t.thankYouMsg}</>
              : <>Thank you, <strong>{form.getValues("customerName")}</strong>! {t.thankYouMsg}</>
            }
          </p>
          <div className="bg-muted p-4 rounded-xl mb-4 border border-border">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{t.orderRef}</p>
            <p className="font-mono text-xl font-bold text-foreground">#{orderId ?? "MM-001"}</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-6 flex items-start gap-2 text-left">
            <span className="text-lg leading-none mt-0.5">📲</span>
            <p className="text-xs text-green-800 leading-relaxed">
              {lang === "hi"
                ? "WhatsApp खुल गया होगा — बस एक बार Send दबाएं और हमें ऑर्डर मिल जाएगा।"
                : "WhatsApp has opened — just tap Send once and we'll receive your order details instantly."}
            </p>
          </div>
          <Button onClick={() => setLocation("/")} className="w-full h-12 rounded-xl text-base">
            {t.returnHome}
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-display text-3xl mb-4">{t.cartEmpty}</h2>
        <p className="text-muted-foreground mb-8">{t.cartEmptyMsg}</p>
        <Button onClick={() => window.history.back()}>{t.goBack}</Button>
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
          {t.back}
        </button>

        <h1 className="font-display text-3xl font-bold mb-6">{t.checkout}</h1>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

          {/* ── Delivery Details ── */}
          <section className="bg-card rounded-2xl border border-border shadow-sm p-5 space-y-4">
            <h2 className="font-semibold text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">1</span>
              {t.deliveryDetails}
            </h2>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{t.fullName}</label>
              <Input
                {...form.register("customerName")}
                placeholder={t.namePlaceholder}
                className={cn("h-11 text-base", form.formState.errors.customerName ? "border-destructive" : "")}
              />
              {form.formState.errors.customerName && (
                <p className="text-destructive text-xs mt-1">{form.formState.errors.customerName.message}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{t.mobileNumber}</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                  +91
                </span>
                <Input
                  {...form.register("phone")}
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder={t.phonePlaceholder}
                  className={cn("h-11 text-base rounded-l-none", form.formState.errors.phone ? "border-destructive" : "")}
                />
              </div>
              {form.formState.errors.phone && (
                <p className="text-destructive text-xs mt-1">{form.formState.errors.phone.message}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium mb-1.5">{t.deliveryAddress}</label>
              <textarea
                {...form.register("address")}
                placeholder={t.addressPlaceholder}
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
              {t.paymentMethod}
            </h2>

            {[
              { id: "cash_on_delivery", label: t.cashOnDelivery, sub: t.cashSub, icon: Truck, badge: null },
              { id: "upi", label: t.upi, sub: t.upiSub, icon: IndianRupee, badge: t.upiDiscount },
            ].map((method) => {
              const selected = paymentMethod === method.id;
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
                  <method.icon size={20} className={selected ? "text-primary" : "text-muted-foreground"} />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{method.label}</p>
                    <p className="text-xs text-muted-foreground">{method.sub}</p>
                  </div>
                  {method.badge && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                      <Tag size={10} />
                      {method.badge}
                    </span>
                  )}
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
              {t.orderSummary}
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
                <span>{t.subtotal}</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {isUpi && (
                <div className="flex justify-between text-green-700 font-medium">
                  <span className="flex items-center gap-1">
                    <Tag size={12} />
                    {t.discount}
                  </span>
                  <span>− {formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between font-display text-xl font-bold text-primary pt-2 border-t border-border">
                <span>{t.total}</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </section>

          {/* ── Error ── */}
          {createOrderMutation.isError && (
            <div className="p-4 bg-destructive/10 text-destructive rounded-xl text-sm border border-destructive/20">
              {t.orderFailed}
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
                {t.placingOrder}
              </>
            ) : (
              `${t.placeOrder} • ${formatCurrency(total)}`
            )}
          </Button>
          <p className="text-xs text-center text-muted-foreground pb-4">
            {t.termsNote}
          </p>
        </form>
      </div>
    </div>
  );
}
