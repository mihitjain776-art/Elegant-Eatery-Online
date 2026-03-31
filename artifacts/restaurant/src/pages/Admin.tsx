import { useState, useEffect, useCallback } from "react";
import { Loader2, RefreshCw, LogOut, Clock, Phone, MapPin, ShoppingBag, IndianRupee, Banknote, ChefHat } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const ADMIN_KEY = "mannat@admin2024";
const REFRESH_INTERVAL = 20_000;

interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
}

function OrderCard({ order }: { order: Order }) {
  const [elapsed, setElapsed] = useState(Date.now() - new Date(order.createdAt).getTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(Date.now() - new Date(order.createdAt).getTime());
    }, 1000);
    return () => clearInterval(timer);
  }, [order.createdAt]);

  const totalSeconds = Math.floor(elapsed / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const isNew = mins < 10;
  const isUrgent = mins < 30;
  const isUpi = order.paymentMethod === "upi";

  const remainingSeconds = Math.max(0, 30 * 60 - totalSeconds);
  const remMins = Math.floor(remainingSeconds / 60);
  const remSecs = remainingSeconds % 60;
  const countdownLabel = `${remMins}:${String(remSecs).padStart(2, "0")}`;

  const displayMins = mins;
  const displaySecs = totalSeconds % 60;
  const agoLabel =
    mins === 0 && displaySecs < 10
      ? "Just now"
      : mins === 0
      ? `${displaySecs}s ago`
      : `${displayMins}m ${String(displaySecs).padStart(2, "0")}s ago`;

  return (
    <div
      className={`rounded-2xl border shadow-sm p-5 space-y-4 transition-all ${
        isNew
          ? "border-orange-400 bg-orange-50 shadow-orange-100"
          : isUrgent
          ? "border-yellow-300 bg-yellow-50"
          : "border-gray-200 bg-white"
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-gray-900">Order #{order.id}</span>
            {isNew && (
              <span className="text-xs font-semibold bg-orange-500 text-white px-2 py-0.5 rounded-full animate-pulse">
                NEW
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            {new Date(order.createdAt).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
            {" · "}
            {agoLabel}
          </p>
        </div>

        {/* Live countdown badge */}
        {isUrgent && (
          <div
            className={`flex items-center gap-1.5 border rounded-xl px-3 py-1.5 text-sm font-semibold shrink-0 ${
              remainingSeconds < 300
                ? "bg-red-600 text-white border-red-700"
                : remainingSeconds < 600
                ? "bg-red-100 text-red-700 border-red-200"
                : "bg-amber-100 text-amber-700 border-amber-200"
            }`}
          >
            <Clock size={14} className="animate-pulse" />
            {remainingSeconds === 0 ? "Time up!" : `Deliver in ${countdownLabel}`}
          </div>
        )}
      </div>

      {/* Customer Info */}
      <div className="space-y-1.5 text-sm">
        <div className="flex items-center gap-2 text-gray-700">
          <span className="font-semibold w-5">👤</span>
          <span className="font-semibold">{order.customerName}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Phone size={14} className="shrink-0 text-gray-400" />
          <span>+91 {order.phone}</span>
        </div>
        <div className="flex items-start gap-2 text-gray-600">
          <MapPin size={14} className="shrink-0 text-gray-400 mt-0.5" />
          <span>{order.address}</span>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white/70 rounded-xl border border-gray-100 p-3 space-y-1.5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
          <ShoppingBag size={11} /> Items
        </p>
        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span className="text-gray-700">
              <span className="font-semibold text-gray-900">{item.quantity}×</span> {item.name}
            </span>
            <span className="font-semibold text-gray-800 shrink-0 ml-2">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1">
        <div
          className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-full ${
            isUpi
              ? "bg-purple-100 text-purple-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {isUpi ? <IndianRupee size={13} /> : <Banknote size={13} />}
          {isUpi ? "UPI Paid" : "Cash on Delivery"}
        </div>
        <span className="font-display font-bold text-xl text-gray-900">
          {formatCurrency(order.total)}
        </span>
      </div>
    </div>
  );
}

export default function Admin() {
  const [password, setPassword] = useState(() => sessionStorage.getItem("adminKey") ?? "");
  const [authed, setAuthed] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState("");

  const fetchOrders = useCallback(async (key: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { "x-admin-key": key },
      });
      if (res.status === 401) {
        setAuthed(false);
        sessionStorage.removeItem("adminKey");
        setError("Session expired. Please log in again.");
        return;
      }
      if (!res.ok) throw new Error("Server error");
      const data: Order[] = await res.json();
      setOrders(data);
      setLastRefresh(new Date());
    } catch {
      setError("Failed to load orders. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { "x-admin-key": pwInput },
      });
      if (res.status === 401) {
        setPwError("Wrong password. Try again.");
        return;
      }
      if (!res.ok) throw new Error();
      const data: Order[] = await res.json();
      sessionStorage.setItem("adminKey", pwInput);
      setPassword(pwInput);
      setOrders(data);
      setLastRefresh(new Date());
      setAuthed(true);
    } catch {
      setPwError("Connection error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (password) {
      fetchOrders(password).then(() => setAuthed(true));
    }
  }, []);

  useEffect(() => {
    if (!authed || !password) return;
    const id = setInterval(() => fetchOrders(password), REFRESH_INTERVAL);
    return () => clearInterval(id);
  }, [authed, password, fetchOrders]);

  const handleLogout = () => {
    sessionStorage.removeItem("adminKey");
    setAuthed(false);
    setPassword("");
    setOrders([]);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm">
          <div className="flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl mx-auto mb-5">
            <ChefHat size={28} className="text-primary" />
          </div>
          <h1 className="font-display text-2xl font-bold text-center mb-1">Mannat Dhaba</h1>
          <p className="text-sm text-muted-foreground text-center mb-6">Admin — Orders Dashboard</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input
                type="password"
                value={pwInput}
                onChange={(e) => setPwInput(e.target.value)}
                placeholder="Enter admin password"
                className="w-full h-11 px-4 rounded-xl border border-input bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
              {pwError && <p className="text-destructive text-xs mt-1">{pwError}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-primary text-primary-foreground rounded-xl font-semibold text-base flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              {loading ? "Checking..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const todayOrders = orders.filter(
    (o) => new Date(o.createdAt).toDateString() === new Date().toDateString()
  );
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(
    (o) => Date.now() - new Date(o.createdAt).getTime() < 30 * 60_000
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-lg">
        <div className="flex items-center gap-2">
          <ChefHat size={20} />
          <span className="font-bold text-base">Mannat Dhaba — Orders</span>
        </div>
        <div className="flex items-center gap-3">
          {lastRefresh && (
            <span className="text-xs text-gray-400 hidden sm:block">
              Updated {lastRefresh.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <button
            onClick={() => fetchOrders(password)}
            disabled={loading}
            className="flex items-center gap-1.5 text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut size={13} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Today's Orders", value: todayOrders.length, icon: "🧾" },
            { label: "Today's Revenue", value: formatCurrency(todayRevenue), icon: "💰" },
            { label: "Pending (< 30 min)", value: pendingOrders.length, icon: "🔥" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="font-bold text-lg text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 leading-tight mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        <p className="text-xs text-center text-gray-400">
          Auto-refreshes every 20 seconds · {orders.length} total orders
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
            {error}
          </div>
        )}

        {loading && orders.length === 0 ? (
          <div className="flex justify-center py-16">
            <Loader2 size={32} className="animate-spin text-gray-400" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <ShoppingBag size={48} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No orders yet</p>
            <p className="text-sm">Orders will appear here automatically</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
