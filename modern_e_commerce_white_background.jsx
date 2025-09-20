import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Heart,
  Search,
  Filter,
  Star,
  ChevronDown,
  X,
  Moon,
  SunMedium,
  Sparkles,
  PackageOpen,
  Truck,
  ShieldCheck,
} from "lucide-react";
import {
  Button,
} from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

// ------- Demo Data -------
const CATEGORIES = [
  "All",
  "Phones",
  "Laptops",
  "Headphones",
  "Wearables",
  "Cameras",
];

const PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Pixelate Pro X",
    brand: "Pixelate",
    category: "Phones",
    price: 899,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    description:
      "A flagship phone with an incredible camera, silky-smooth display, and all‑day battery.",
    badges: ["Bestseller", "New"],
  },
  {
    id: "p2",
    title: "AuroraBook 14",
    brand: "Aurora",
    category: "Laptops",
    price: 1299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    description:
      "Ultra‑thin laptop with blazing performance, 16‑hour battery, and a color‑accurate display.",
    badges: ["Pro Choice"],
  },
  {
    id: "p3",
    title: "CloudBuds 2",
    brand: "Nimbus",
    category: "Headphones",
    price: 179,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1518441982124-5f2459c8f5a3?q=80&w=1200&auto=format&fit=crop",
    description:
      "True wireless earbuds with adaptive ANC and spatial audio for immersive sound.",
    badges: ["Hot"],
  },
  {
    id: "p4",
    title: "PulseFit Neo",
    brand: "Pulse",
    category: "Wearables",
    price: 249,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200&auto=format&fit=crop",
    description:
      "Smartwatch with ECG, body temp sensors, and 7‑day battery life.",
    badges: [],
  },
  {
    id: "p5",
    title: "Photon S5",
    brand: "Photon",
    category: "Cameras",
    price: 1599,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop",
    description:
      "Mirrorless camera with 8K video, dual pixel AF, and superb low‑light performance.",
    badges: ["Creator's Pick"],
  },
  {
    id: "p6",
    title: "NovaBook Air 13",
    brand: "Nova",
    category: "Laptops",
    price: 999,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    description:
      "Feather‑light productivity machine with fanless design and instant wake.",
    badges: ["Value"],
  },
  {
    id: "p7",
    title: "EchoPods Max",
    brand: "Echo",
    category: "Headphones",
    price: 399,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1518441982124-5f2459c8f5a3?q=80&w=1200&auto=format&fit=crop",
    description:
      "Over‑ear headphones with studio‑grade drivers and crystal‑clear calls.",
    badges: ["Studio"],
  },
  {
    id: "p8",
    title: "Photon Compact C2",
    brand: "Photon",
    category: "Cameras",
    price: 699,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop",
    description:
      "Pocket camera that punches above its size with a large sensor and fast lens.",
    badges: ["Travel"],
  },
];

// ------- Types -------
type Product = {
  id: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  badges: string[];
};

// ------- Utilities -------
function currency(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

// ------- Main Component -------
export default function EcommercePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [dark, setDark] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [active, setActive] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) =>
      [p.title, p.brand, p.category].join(" ").toLowerCase().includes(query.toLowerCase())
    );
    if (category !== "All") list = list.filter((p) => p.category === category);
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list];
    }
    return list;
  }, [query, category, sort]);

  const totals = useMemo(() => {
    const items = Object.entries(cart);
    const subtotal = items.reduce((sum, [id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      return sum + (p ? p.price * qty : 0);
    }, 0);
    const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 19;
    const tax = subtotal * 0.08;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }, [cart]);

  const toggleWish = (id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const addToCart = (id: string, qty = 1) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + qty }));

  const setQty = (id: string, qty: number) =>
    setCart((c) => ({ ...c, [id]: Math.max(1, Math.min(99, qty)) }));

  const removeFromCart = (id: string) =>
    setCart((c) => {
      const { [id]: _, ...rest } = c;
      return rest;
    });

  return (
    <div className={cn("min-h-screen antialiased", dark ? "dark" : "")}> 
      {/* Background changed to solid white */}
      <div className="fixed inset-0 -z-10 bg-white" />

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-slate-950/60 border-b border-slate-200/60 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 font-semibold text-xl">
            <Sparkles className="h-5 w-5" />
            <span>NovaStore</span>
          </div>

          <div className="ml-auto hidden md:flex items-center gap-2 max-w-md w-full">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands…"
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={(v) => setCategory(v)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(v: any) => setSort(v)}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low → High</SelectItem>
                <SelectItem value="price-desc">Price: High → Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="ml-2 flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)}>
              {dark ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger asChild>
                <Button variant="default" className="gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Cart
                  {Object.keys(cart).length > 0 && (
                    <Badge variant="secondary" className="ml-1">
                      {Object.values(cart).reduce((a, b) => a + b, 0)}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle>Your Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-4 space-y-4">
                  {Object.keys(cart).length === 0 && (
                    <div className="flex flex-col items-center gap-2 py-12 text-center">
                      <PackageOpen className="h-10 w-10 opacity-60" />
                      <p className="text-sm opacity-80">Your cart is empty. Start shopping!</p>
                    </div>
                  )}

                  {Object.entries(cart).map(([id, qty]) => {
                    const p = PRODUCTS.find((x) => x.id === id)!;
                    return (
                      <div key={id} className="flex gap-3">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="h-20 w-20 rounded-xl object-cover border"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-medium leading-tight">{p.title}</p>
                              <p className="text-sm opacity-70">{currency(p.price)}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => removeFromCart(id)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <Label htmlFor={`qty-${id}`} className="text-xs opacity-70">
                              Qty
                            </Label>
                            <Input
                              id={`qty-${id}`}
                              type="number"
                              min={1}
                              max={99}
                              value={qty}
                              onChange={(e) => setQty(id, Number(e.target.value || 1))}
                              className="w-20"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="mt-6 rounded-2xl border p-4 space-y-2 bg-white/60 dark:bg-slate-900/60">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{currency(totals.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>{totals.shipping === 0 ? "Free" : currency(totals.shipping)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax</span>
                      <span>{currency(totals.tax)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-base pt-2 border-t">
                      <span>Total</span>
                      <span>{currency(totals.total)}</span>
                    </div>
                  </div>
                </div>
                <SheetFooter className="mt-4">
                  <Button className="w-full">Checkout</Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile search/filters */}
        <div className="md:hidden border-t border-slate-200/60 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-2">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands…"
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={(v) => setCategory(v)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                Discover tech that <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-fuchsia-600">elevates</span> your day
              </h1>
              <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-xl">
                Shop curated gadgets from top brands. Free shipping over $1000, 30‑day returns, and 24/7 support.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => setCategory("Laptops")}>Shop Laptops</Button>
                <Button variant="secondary" onClick={() => setCategory("Phones")}>
                  Explore Phones
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Fast delivery</div>
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Secure checkout</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="relative"
            >
              <div className="absolute -inset-6 -z-10 bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 rounded-[2rem] blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop"
                alt="Hero products"
                className="rounded-3xl border object-cover w-full aspect-[5/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Trending Products</h2>
          <div className="hidden md:flex items-center gap-2">
            <Filter className="h-4 w-4 opacity-60" />
            <span className="text-sm opacity-80">{filtered.length} results</span>
            <Select value={sort} onValueChange={(v: any) => setSort(v)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low → High</SelectItem>
                <SelectItem value="price-desc">Price: High → Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Card key={p.id} className="overflow-hidden group">
              <div className="relative">
                <img src={p.image} alt={p.title} className="h-56 w-full object-cover" />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  {p.badges.map((b) => (
                    <Badge key={b} variant="secondary" className="backdrop-blur bg-white/70 dark:bg-slate-900/50">
                      {b}
                    </Badge>
                  ))}
                </div>
                <button
                  aria-label="Toggle wishlist"
                  onClick={() => toggleWish(p.id)}
                  className={cn(
                    "absolute right-3 top-3 rounded-full p-2 transition border backdrop-blur",
                    wishlist.includes(p.id)
                      ? "bg-fuchsia-600 text-white border-fuchsia-600"
                      : "bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-white/40 dark:border-slate-700/60"
                  )}
                >
                  <Heart className={cn("h-4 w-4", wishlist.includes(p.id) && "fill-current")} />
                </button>
              </div>

              <CardHeader>
                <CardTitle className="text-lg leading-tight line-clamp-1">{p.title}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <Stars rating={p.rating} />
                  <span className="text-xs opacity-70">{p.brand}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 min-h-[2.5rem]">{p.description}</p>
              </CardContent>
              <CardFooter className="flex items-center justify-between">
                <div className="text-lg font-semibold">{currency(p.price)}</div>
                <div className="flex items-center gap-2">
                  <Dialog open={active?.id === p.id} onOpenChange={(open) => setActive(open ? p : null)}>
                    <DialogTrigger asChild>
                      <Button variant="secondary">Details</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          {p.title}
                          <Badge variant="outline">{p.category}</Badge>
                        </DialogTitle>
                      </DialogHeader>
                      <div className="grid md:grid-cols-2 gap-6">
                        <img src={p.image} alt={p.title} className="rounded-xl border object-cover w-full aspect-square" />
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Stars rating={p.rating} />
                            <span className="text-sm opacity-70">{p.brand}</span>
                          </div>
                          <p className="text-sm opacity-90 leading-relaxed">{p.description}</p>
                          <div className="mt-4 text-2xl font-semibold">{currency(p.price)}</div>
                          <div className="mt-4 flex gap-2">
                            <Button onClick={() => addToCart(p.id)}>Add to cart</Button>
                            <Button variant="secondary" onClick={() => toggleWish(p.id)}>
                              {wishlist.includes(p.id) ? "Wishlisted" : "Add to wishlist"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button onClick={() => { addToCart(p.id); setCartOpen(true); }}>
                    <ShoppingCart className="h-4 w-4 mr-2" /> Add
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 dark:border-slate-800 py-10">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-semibold mb-2">NovaStore</div>
            <p className="opacity-70">Modern tech, curated for quality. Built with Next.js + Tailwind.</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Support</div>
            <ul className="space-y-1 opacity-80">
              <li>Help Center</li>
              <li>Returns</li>
              <li>Shipping</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Legal</div>
            <ul className="space-y-1 opacity-80">
              <li>Privacy</li>
              <li>Terms</li>
              <li>Cookies</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 mt-6 text-xs opacity-60">© {new Date().getFullYear()} NovaStore. All rights reserved.</div>
      </footer>
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <div className="flex items-center">
      {Array.from({ length: full }).map((_, i) => (
        <Star key={`f-${i}`} className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
      ))}
      {half && <Star className="h-4 w-4 fill-yellow-400/70 stroke-yellow-400" />}
      {Array.from({ length: empty }).map((_, i) => (
        <Star key={`e-${i}`} className="h-4 w-4 opacity-30" />
      ))}
    </div>
  );
}
