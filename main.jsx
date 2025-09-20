const { useMemo, useState } = React;
const { createRoot } = ReactDOM;

const ICONS = {
  sparkle: String.fromCodePoint(0x2728),
  search: String.fromCodePoint(0x1f50d),
  cart: String.fromCodePoint(0x1f6d2),
  moon: String.fromCodePoint(0x1f319),
  sun: String.fromCodePoint(0x2600),
  truck: String.fromCodePoint(0x1f69a),
  shield: String.fromCodePoint(0x1f6e1),
  package: String.fromCodePoint(0x1f4e6),
  close: String.fromCodePoint(0x2716),
  heartFilled: String.fromCodePoint(0x2764),
  heartEmpty: String.fromCodePoint(0x2661),
  filter: String.fromCodePoint(0x2699),
};

const CATEGORIES = [
  "All",
  "Phones",
  "Laptops",
  "Headphones",
  "Wearables",
  "Cameras",
];

const PRODUCTS = [
  {
    id: "p1",
    title: "Pixelate Pro X",
    brand: "Pixelate",
    category: "Phones",
    price: 899,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    description:
      "A flagship phone with an incredible camera, silky-smooth display, and all-day battery.",
    badges: ["Bestseller", "New"],
  },
  {
    id: "p2",
    title: "AuroraBook 14",
    brand: "Aurora",
    category: "Laptops",
    price: 1299,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    description:
      "Ultra-thin laptop with blazing performance, 16-hour battery, and a color-accurate display.",
    badges: ["Pro Choice"],
  },
  {
    id: "p3",
    title: "CloudBuds 2",
    brand: "Nimbus",
    category: "Headphones",
    price: 179,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1518441982124-5f2459c8f5a3?q=80&w=1200&auto=format&fit=crop",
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
    image:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200&auto=format&fit=crop",
    description:
      "Smartwatch with ECG, body temperature sensors, and 7-day battery life.",
    badges: [],
  },
  {
    id: "p5",
    title: "Photon S5",
    brand: "Photon",
    category: "Cameras",
    price: 1599,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop",
    description:
      "Mirrorless camera with 8K video, dual pixel AF, and superb low-light performance.",
    badges: ["Creator's Pick"],
  },
  {
    id: "p6",
    title: "NovaBook Air 13",
    brand: "Nova",
    category: "Laptops",
    price: 999,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    description:
      "Feather-light productivity machine with fanless design and instant wake.",
    badges: ["Value"],
  },
  {
    id: "p7",
    title: "EchoPods Max",
    brand: "Echo",
    category: "Headphones",
    price: 399,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1518441982124-5f2459c8f5a3?q=80&w=1200&auto=format&fit=crop",
    description:
      "Over-ear headphones with studio-grade drivers and crystal-clear calls.",
    badges: ["Studio"],
  },
  {
    id: "p8",
    title: "Photon Compact C2",
    brand: "Photon",
    category: "Cameras",
    price: 699,
    rating: 4.1,
    image:
      "https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop",
    description:
      "Pocket camera that punches above its size with a large sensor and fast lens.",
    badges: ["Travel"],
  },
];

function cn(...values) {
  return values.filter(Boolean).join(" ");
}

function currency(n) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

const buttonVariants = {
  default:
    "bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-950 dark:hover:bg-white",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
  ghost: "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800",
};

const buttonSizes = {
  default: "h-10 px-4 py-2 text-sm",
  icon: "h-9 w-9",
};

const Button = React.forwardRef(function Button(
  { className = "", variant = "default", size = "default", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-slate-600 dark:focus-visible:ring-offset-slate-950",
        buttonVariants[variant] || buttonVariants.default,
        buttonSizes[size] || buttonSizes.default,
        className
      )}
      {...props}
    />
  );
});
Button.displayName = "Button";

const badgeVariants = {
  default: "bg-slate-900 text-white",
  secondary:
    "bg-white/70 text-slate-900 backdrop-blur dark:bg-slate-900/60 dark:text-slate-100",
  outline:
    "border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200",
};

function Badge({ className = "", variant = "default", children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        badgeVariants[variant] || badgeVariants.default,
        className
      )}
    >
      {children}
    </span>
  );
}

const Input = React.forwardRef(function Input({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-full border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-700",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";

function Card({ className = "", children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function CardHeader({ className = "", children }) {
  return <div className={cn("px-5 pt-5", className)}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={cn("px-5", className)}>{children}</div>;
}

function CardFooter({ className = "", children }) {
  return <div className={cn("px-5 pb-5", className)}>{children}</div>;
}

function CardTitle({ className = "", children }) {
  return <h3 className={cn("text-lg font-semibold", className)}>{children}</h3>;
}

function CardDescription({ className = "", children }) {
  return (
    <p className={cn("text-sm text-slate-500 dark:text-slate-300", className)}>
      {children}
    </p>
  );
}

function EmojiIcon({ symbol, label, className = "" }) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn("inline-flex items-center justify-center", className)}
    >
      {symbol}
    </span>
  );
}

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <span className="flex items-center text-sm leading-none">
      {Array.from({ length: full }).map((_, index) => (
        <span key={`full-${index}`} className="text-yellow-500">
          {"\u2605"}
        </span>
      ))}
      {half && (
        <span className="text-yellow-400">
          {"\u2605"}
        </span>
      )}
      {Array.from({ length: empty }).map((_, index) => (
        <span key={`empty-${index}`} className="text-slate-300">
          {"\u2606"}
        </span>
      ))}
    </span>
  );
}

function CartDrawer({ open, onClose, items, totals, setQty, removeFromCart }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="relative ml-auto flex h-full w-full max-w-md flex-col overflow-hidden bg-white p-6 shadow-2xl dark:bg-slate-950">
        <button
          type="button"
          className="absolute right-5 top-5 text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          onClick={onClose}
          aria-label="Close cart"
        >
          {ICONS.close}
        </button>

        <h2 className="text-lg font-semibold">Your Cart</h2>

        <div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-16 text-center text-sm text-slate-500">
              <EmojiIcon
                symbol={ICONS.package}
                label="Empty cart"
                className="text-3xl"
              />
              <p>Your cart is empty. Start shopping!</p>
            </div>
          ) : (
            items.map(({ product, qty }) => (
              <div key={product.id} className="flex gap-3">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-20 w-20 rounded-xl border object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium leading-tight">{product.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-300">
                        {currency(product.price)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(product.id)}
                      aria-label="Remove from cart"
                    >
                      {ICONS.close}
                    </Button>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <label
                      htmlFor={`qty-${product.id}`}
                      className="text-xs text-slate-500 dark:text-slate-300"
                    >
                      Qty
                    </label>
                    <Input
                      id={`qty-${product.id}`}
                      type="number"
                      min={1}
                      max={99}
                      value={qty}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        setQty(
                          product.id,
                          Number.isFinite(next) ? next : 1
                        );
                      }}
                      className="w-20"
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm shadow-inner dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{currency(totals.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{totals.shipping === 0 ? "Free" : currency(totals.shipping)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>{currency(totals.tax)}</span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold dark:border-slate-700">
            <span>Total</span>
            <span>{currency(totals.total)}</span>
          </div>
        </div>

        <Button className="mt-4 w-full">Checkout</Button>
      </div>
    </div>
  );
}

function ProductModal({ product, wishlist, toggleWish, onAddToCart, onClose }) {
  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="relative z-10 mx-4 w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-950">
        <button
          type="button"
          className="absolute right-5 top-5 text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          onClick={onClose}
          aria-label="Close details"
        >
          {ICONS.close}
        </button>

        <div className="grid gap-6 md:grid-cols-2">
          <img
            src={product.image}
            alt={product.title}
            className="aspect-square w-full rounded-2xl border object-cover"
          />
          <div>
            <h3 className="text-2xl font-semibold">{product.title}</h3>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <Stars rating={product.rating} />
              <span>{product.brand}</span>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              {product.description}
            </p>
            <div className="mt-4 text-2xl font-semibold">
              {currency(product.price)}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  onAddToCart(product.id);
                  onClose();
                }}
              >
                Add to cart
              </Button>
              <Button
                variant="secondary"
                onClick={() => toggleWish(product.id)}
              >
                {isWishlisted ? "Wishlisted" : "Add to wishlist"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const selectBase =
  "h-10 rounded-full border border-slate-200 bg-white px-3 text-sm shadow-sm focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

function EcommercePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [dark, setDark] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState({});
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((product) =>
      [product.title, product.brand, product.category]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase())
    );

    if (category !== "All") {
      list = list.filter((product) => product.category === category);
    }

    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [query, category, sort]);

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = PRODUCTS.find((item) => item.id === id);
          return product ? { product, qty } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const itemCount = cartItems.reduce((total, item) => total + item.qty, 0);

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.qty,
      0
    );
    const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 19;
    const tax = subtotal * 0.08;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }, [cartItems]);

  const toggleWish = (id) =>
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );

  const addToCart = (id, qty = 1) =>
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + qty }));

  const setQty = (id, qty) =>
    setCart((current) => {
      if (!current[id]) return current;
      const next = Math.max(1, Math.min(99, qty));
      return { ...current, [id]: next };
    });

  const removeFromCart = (id) =>
    setCart((current) => {
      const { [id]: _removed, ...rest } = current;
      return rest;
    });

  const openProduct = (product) => setActive(product);

  return (
    <div className={cn("min-h-screen antialiased transition-colors", dark && "dark")}>
      <div className="fixed inset-0 -z-10 bg-white dark:bg-slate-950" />

      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2 text-xl font-semibold">
            <EmojiIcon symbol={ICONS.sparkle} label="NovaStore" className="text-lg" />
            <span>NovaStore</span>
          </div>

          <div className="ml-auto hidden w-full max-w-xl items-center gap-2 md:flex">
            <div className="relative w-full">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {ICONS.search}
              </span>
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, brands..."
                className="pl-9"
              />
            </div>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={cn(selectBase, "w-40")}
            >
              {CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className={cn(selectBase, "w-44")}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          <div className="ml-2 flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDark((value) => !value)}
              aria-label="Toggle theme"
            >
              {dark ? ICONS.sun : ICONS.moon}
            </Button>

            <Button
              variant="default"
              className="gap-2"
              onClick={() => setCartOpen(true)}
            >
              {ICONS.cart}
              <span>Cart</span>
              {itemCount > 0 && (
                <Badge variant="secondary" className="ml-1 bg-fuchsia-600 text-white">
                  {itemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        <div className="border-t border-slate-200/60 px-4 py-3 md:hidden">
          <div className="flex items-center gap-2">
            <div className="relative w-full">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {ICONS.search}
              </span>
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, brands..."
                className="pl-9"
              />
            </div>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={cn(selectBase, "w-[140px]")}
            >
              {CATEGORIES.map((option) => (
                <option key={`mobile-${option}`} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-6 pt-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Discover tech that{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
                elevates
              </span>
              {" "}your day
            </h1>
            <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
              Shop curated gadgets from top brands. Free shipping over $1000, 30-day returns, and 24/7 support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setCategory("Laptops")}>Shop Laptops</Button>
              <Button variant="secondary" onClick={() => setCategory("Phones")}>
                Explore Phones
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                {ICONS.truck} <span>Fast delivery</span>
              </div>
              <div className="flex items-center gap-2">
                {ICONS.shield} <span>Secure checkout</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop"
              alt="Hero products"
              className="aspect-[5/3] w-full rounded-3xl border object-cover"
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-semibold">Trending Products</h2>
          <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            {ICONS.filter}
            <span>{filtered.length} results</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className={cn(selectBase, "w-44")}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden cursor-pointer"
              onClick={() => openProduct(product)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openProduct(product);
                }
              }}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-56 w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <Badge
                      key={badge}
                      variant="secondary"
                      className="bg-white/80 text-slate-900 dark:bg-slate-900/70 dark:text-slate-100"
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Toggle wishlist"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleWish(product.id);
                  }}
                  className={cn(
                    "absolute right-3 top-3 rounded-full border p-2 transition backdrop-blur",
                    wishlist.includes(product.id)
                      ? "border-fuchsia-600 bg-fuchsia-600 text-white"
                      : "border-white/60 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100"
                  )}
                >
                  {wishlist.includes(product.id)
                    ? ICONS.heartFilled
                    : ICONS.heartEmpty}
                </button>
              </div>

              <CardHeader>
                <CardTitle className="line-clamp-1 leading-tight">
                  {product.title}
                </CardTitle>
                <CardDescription className="mt-1 flex items-center gap-1">
                  <Stars rating={product.rating} />
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {product.brand}
                  </span>
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p className="min-h-[2.5rem] text-sm text-slate-600 dark:text-slate-300">
                  {product.description}
                </p>
              </CardContent>

              <CardFooter className="flex items-center justify-between">
                <div className="text-lg font-semibold">
                  {currency(product.price)}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={(event) => {
                      event.stopPropagation();
                      openProduct(product);
                    }}
                  >
                    View
                  </Button>
                  <Button
                    onClick={(event) => {
                      event.stopPropagation();
                      addToCart(product.id);
                      setCartOpen(true);
                    }}
                  >
                    {ICONS.cart}
                    <span className="ml-2">Add</span>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200/60 py-10 dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 text-sm md:grid-cols-3">
          <div>
            <div className="mb-2 font-semibold">NovaStore</div>
            <p className="text-slate-600 dark:text-slate-300">
              Modern tech, curated for quality. Built with React and Tailwind CSS.
            </p>
          </div>
          <div>
            <div className="mb-2 font-semibold">Support</div>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300">
              <li>Help Center</li>
              <li>Returns</li>
              <li>Shipping</li>
            </ul>
          </div>
          <div>
            <div className="mb-2 font-semibold">Legal</div>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300">
              <li>Privacy</li>
              <li>Terms</li>
              <li>Cookies</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-7xl px-4 text-xs text-slate-500 dark:text-slate-400">
          (c) {new Date().getFullYear()} NovaStore. All rights reserved.
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        totals={totals}
        setQty={setQty}
        removeFromCart={removeFromCart}
      />

      <ProductModal
        product={active}
        onClose={() => setActive(null)}
        onAddToCart={addToCart}
        wishlist={wishlist}
        toggleWish={toggleWish}
      />
    </div>
  );
}

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<EcommercePage />);
}
