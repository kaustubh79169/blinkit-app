import { useState, useEffect, useCallback } from "react";

// ── data ──────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "fruits", icon: "🍎", label: "Fruits & Veggies" },
  { id: "dairy", icon: "🥛", label: "Dairy & Breakfast" },
  { id: "snacks", icon: "🍿", label: "Munchies" },
  { id: "beverages", icon: "🧃", label: "Cold Drinks" },
  { id: "bakery", icon: "🍞", label: "Bakery" },
  { id: "personal", icon: "🧴", label: "Personal Care" },
  { id: "household", icon: "🧹", label: "Household" },
  { id: "meat", icon: "🥩", label: "Meat & Fish" },
];

const PRODUCTS = [
  { id:1, name:"Amul Taaza Milk", price:28, mrp:30, img:"🥛", category:"dairy", weight:"500ml", badge:"BESTSELLER" },
  { id:2, name:"Fortune Sunflower Oil", price:145, mrp:160, img:"🫙", category:"household", weight:"1L", badge:"18% OFF" },
  { id:3, name:"Fresh Bananas", price:49, mrp:60, img:"🍌", category:"fruits", weight:"1 Dozen", badge:"FRESH" },
  { id:4, name:"Lay's Classic Salted", price:20, mrp:20, img:"🍟", category:"snacks", weight:"26g", badge:null },
  { id:5, name:"Red Bull Energy", price:125, mrp:130, img:"🥤", category:"beverages", weight:"250ml", badge:"4% OFF" },
  { id:6, name:"Britannia Brown Bread", price:45, mrp:48, img:"🍞", category:"bakery", weight:"400g", badge:null },
  { id:7, name:"Dove Soap", price:65, mrp:75, img:"🧼", category:"personal", weight:"75g", badge:"13% OFF" },
  { id:8, name:"Alphonso Mangoes", price:299, mrp:350, img:"🥭", category:"fruits", weight:"1kg", badge:"SEASONAL" },
  { id:9, name:"Amul Butter", price:55, mrp:58, img:"🧈", category:"dairy", weight:"100g", badge:null },
  { id:10, name:"Kurkure Masala", price:20, mrp:20, img:"🌶️", category:"snacks", weight:"90g", badge:null },
  { id:11, name:"Coca-Cola", price:40, mrp:45, img:"🥤", category:"beverages", weight:"750ml", badge:"11% OFF" },
  { id:12, name:"Maggi Noodles", price:14, mrp:14, img:"🍜", category:"snacks", weight:"70g", badge:"STAPLE" },
  { id:13, name:"Dettol Handwash", price:99, mrp:120, img:"🧴", category:"personal", weight:"200ml", badge:"17% OFF" },
  { id:14, name:"Chicken Breast", price:299, mrp:320, img:"🍗", category:"meat", weight:"500g", badge:"FRESH" },
  { id:15, name:"Eggs (White)", price:89, mrp:95, img:"🥚", category:"dairy", weight:"12 pcs", badge:null },
  { id:16, name:"Tide Detergent", price:140, mrp:155, img:"🫧", category:"household", weight:"1kg", badge:"10% OFF" },
];

const BANNERS = [
  { id:1, title:"Delivery in 10 minutes", sub:"Order now & get it fresh", color:"#0C831F", accent:"#F8C829", emoji:"⚡" },
  { id:2, title:"Fresh Fruits & Veggies", sub:"Farm to door, same day", color:"#1E3A2F", accent:"#7ED957", emoji:"🥦" },
  { id:3, title:"Big Weekend Sale", sub:"Up to 40% off on groceries", color:"#1A1A2E", accent:"#E94560", emoji:"🛒" },
];

const OFFERS = [
  { id:1, title:"Combo Deals", desc:"Save big on family packs", color:"#FFF3CD", icon:"🎁" },
  { id:2, title:"Buy 2 Get 1", desc:"On select snacks & beverages", color:"#D4EDDA", icon:"🎯" },
  { id:3, title:"Free Delivery", desc:"On orders above ₹199", color:"#D1ECF1", icon:"🚴" },
];

// ── styles ─────────────────────────────────────────────────────────────────────
const G = {
  green: "#0C831F",
  greenLight: "#E8F5E9",
  yellow: "#F8C829",
  bg: "#F0F0F5",
  white: "#FFFFFF",
  text: "#1A1A1A",
  muted: "#7C7C7C",
  border: "#E8E8E8",
  red: "#E53935",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: ${G.bg}; color: ${G.text}; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 3px; }
  .page { min-height: 100vh; padding-bottom: 80px; }
  .fade-in { animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .slide-up { animation: slideUp 0.35s ease; }
  @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
  .btn-bounce:active { transform: scale(0.94); transition: transform 0.1s; }
  .nav-item { display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:8px 12px;border-radius:12px;transition:background 0.2s; }
  .nav-item:hover { background: ${G.greenLight}; }
  .nav-item.active { color: ${G.green}; }
  .product-card { background:${G.white};border-radius:16px;padding:12px;cursor:pointer;transition:transform 0.2s,box-shadow 0.2s;position:relative; }
  .product-card:hover { transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,0.1); }
  .add-btn { border:2px solid ${G.green};color:${G.green};background:white;border-radius:10px;font-weight:700;font-size:14px;padding:6px 16px;cursor:pointer;transition:all 0.2s; }
  .add-btn:hover { background:${G.green};color:white; }
  .qty-btn { background:${G.green};color:white;border:none;border-radius:8px;width:28px;height:28px;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-weight:700; }
  .search-input { width:100%;border:none;outline:none;font-family:'DM Sans',sans-serif;font-size:15px;background:transparent; }
  .tag { background:${G.greenLight};color:${G.green};border-radius:6px;padding:2px 8px;font-size:11px;font-weight:700;letter-spacing:0.5px; }
  .tag-red { background:#FEE;color:${G.red}; }
  .skeleton { background:linear-gradient(90deg,#f0f0f0 25%,#e0e0e0 50%,#f0f0f0 75%);background-size:200% 100%;animation:shimmer 1.5s infinite; }
  @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  .banner-dot { width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,0.5);cursor:pointer;transition:all 0.2s; }
  .banner-dot.active { background:white;width:20px;border-radius:4px; }
  input[type=number]::-webkit-inner-spin-button { -webkit-appearance:none; }
`;

// ── helpers ────────────────────────────────────────────────────────────────────
const useCart = () => {
  const [cart, setCart] = useState({});
  const add = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) => setCart(c => { const n = { ...c }; if (n[id] > 1) n[id]--; else delete n[id]; return n; });
  const total = Object.entries(cart).reduce((s, [id, q]) => {
    const p = PRODUCTS.find(p => p.id === +id);
    return s + (p ? p.price * q : 0);
  }, 0);
  const count = Object.values(cart).reduce((s, q) => s + q, 0);
  return { cart, add, remove, total, count };
};

// ── COMPONENTS ─────────────────────────────────────────────────────────────────
const ProductCard = ({ product, cart, add, remove }) => {
  const qty = cart[product.id] || 0;
  const disc = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  return (
    <div className="product-card">
      {product.badge && (
        <span className={`tag ${product.badge === 'FRESH' || product.badge === 'SEASONAL' ? '' : 'tag-red'}`}
          style={{ position: "absolute", top: 10, left: 10, fontSize: 9, zIndex: 1 }}>
          {product.badge}
        </span>
      )}
      <div style={{ fontSize: 52, textAlign: "center", margin: "8px 0 12px", lineHeight: 1 }}>
        {product.img}
      </div>
      <div style={{ fontSize: 11, color: G.muted, marginBottom: 2 }}>{product.weight}</div>
      <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.3, marginBottom: 8, minHeight: 34 }}>
        {product.name}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
        <span style={{ fontWeight: 700, fontSize: 15 }}>₹{product.price}</span>
        {disc > 0 && (
          <>
            <span style={{ fontSize: 11, color: G.muted, textDecoration: "line-through" }}>₹{product.mrp}</span>
            <span style={{ fontSize: 10, color: G.green, fontWeight: 700 }}>{disc}% off</span>
          </>
        )}
      </div>
      {qty === 0 ? (
        <button className="add-btn btn-bounce" style={{ width: "100%" }} onClick={() => add(product.id)}>
          ADD +
        </button>
      ) : (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: G.green, borderRadius: 10, padding: "4px 8px" }}>
          <button className="qty-btn" style={{ background: "transparent", fontSize: 20 }} onClick={() => remove(product.id)}>−</button>
          <span style={{ color: "white", fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{qty}</span>
          <button className="qty-btn" style={{ background: "transparent", fontSize: 18 }} onClick={() => add(product.id)}>+</button>
        </div>
      )}
    </div>
  );
};

const Header = ({ page, setPage, cartCount, cartTotal, searchQ, setSearchQ }) => {
  const [showSearch, setShowSearch] = useState(false);
  return (
    <div style={{ background: G.green, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(0,0,0,0.15)" }}>
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "12px 16px" }}>
        {showSearch ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => { setShowSearch(false); setSearchQ(""); }}
              style={{ background: "transparent", border: "none", color: "white", fontSize: 20, cursor: "pointer" }}>←</button>
            <div style={{ flex: 1, background: "white", borderRadius: 12, padding: "10px 14px", display: "flex", gap: 8, alignItems: "center" }}>
              <span>🔍</span>
              <input className="search-input" autoFocus placeholder="Search for groceries, fruits..." 
                value={searchQ} onChange={e => { setSearchQ(e.target.value); setPage("search"); }} />
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ cursor: "pointer" }} onClick={() => setPage("home")}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 22 }}>⚡</span>
                <span style={{ color: "white", fontWeight: 800, fontSize: 22, letterSpacing: -0.5 }}>blinkit</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                <span style={{ color: G.yellow, fontSize: 11, fontWeight: 700 }}>⚡ Delivery in 10 mins</span>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>• Koramangala, Bengaluru</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowSearch(true)}
                style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", borderRadius: 12, width: 40, height: 40, fontSize: 18, cursor: "pointer" }}>🔍</button>
              {cartCount > 0 && (
                <button className="btn-bounce" onClick={() => setPage("cart")}
                  style={{ background: G.yellow, border: "none", borderRadius: 12, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: 13, color: G.text }}>
                  <span>🛒</span> ₹{cartTotal}
                  <span style={{ background: G.green, color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const BottomNav = ({ page, setPage, cartCount }) => {
  const items = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "categories", icon: "📦", label: "Categories" },
    { id: "orders", icon: "📋", label: "Orders" },
    { id: "account", icon: "👤", label: "Account" },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: G.white, borderTop: `1px solid ${G.border}`, zIndex: 100, boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", justifyContent: "space-around", padding: "6px 0" }}>
        {items.map(item => (
          <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
            <div style={{ position: "relative" }}>
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              {item.id === "cart" && cartCount > 0 && (
                <span style={{ position: "absolute", top: -4, right: -6, background: G.red, color: "white", borderRadius: "50%", width: 16, height: 16, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cartCount}</span>
              )}
            </div>
            <span style={{ fontSize: 11, fontWeight: page === item.id ? 700 : 400, color: page === item.id ? G.green : G.muted }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── PAGES ──────────────────────────────────────────────────────────────────────
const HomePage = ({ cart, add, remove, setPage, setActiveCat }) => {
  const [banner, setBanner] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setBanner(b => (b + 1) % BANNERS.length), 3500);
    return () => clearInterval(t);
  }, []);

  const featuredProds = PRODUCTS.slice(0, 8);

  return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: "16px" }}>
      {/* Banner */}
      <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 20, position: "relative", height: 160 }}>
        {BANNERS.map((b, i) => (
          <div key={b.id} style={{
            position: "absolute", inset: 0, background: `linear-gradient(135deg, ${b.color} 0%, ${b.color}cc 100%)`,
            padding: 24, display: "flex", flexDirection: "column", justifyContent: "center",
            opacity: i === banner ? 1 : 0, transition: "opacity 0.6s ease", pointerEvents: i === banner ? "auto" : "none"
          }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>{b.emoji}</div>
            <div style={{ color: "white", fontWeight: 800, fontSize: 22, lineHeight: 1.2 }}>{b.title}</div>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, marginTop: 4 }}>{b.sub}</div>
            <div style={{ position: "absolute", bottom: 16, right: 20, display: "flex", gap: 6 }}>
              {BANNERS.map((_, j) => <div key={j} className={`banner-dot ${j === banner ? "active" : ""}`} onClick={() => setBanner(j)} />)}
            </div>
          </div>
        ))}
      </div>

      {/* Offers row */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24, overflowX: "auto", paddingBottom: 4 }}>
        {OFFERS.map(o => (
          <div key={o.id} style={{ background: o.color, borderRadius: 14, padding: "12px 14px", minWidth: 140, flexShrink: 0, cursor: "pointer" }}>
            <div style={{ fontSize: 24 }}>{o.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 13, marginTop: 4 }}>{o.title}</div>
            <div style={{ fontSize: 11, color: G.muted, marginTop: 2 }}>{o.desc}</div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontWeight: 800, fontSize: 18 }}>Shop by Category</h2>
          <span style={{ color: G.green, fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={() => setPage("categories")}>See all →</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {CATEGORIES.map(cat => (
            <div key={cat.id} onClick={() => { setActiveCat(cat.id); setPage("category"); }}
              style={{ background: G.white, borderRadius: 14, padding: "14px 8px", textAlign: "center", cursor: "pointer", transition: "transform 0.2s" }}
              onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}>
              <div style={{ fontSize: 28 }}>{cat.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: G.text, marginTop: 6, lineHeight: 1.2 }}>{cat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontWeight: 800, fontSize: 18 }}>🔥 Featured Picks</h2>
          <span style={{ color: G.green, fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={() => setPage("categories")}>View all</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {featuredProds.map(p => (
            <ProductCard key={p.id} product={p} cart={cart} add={add} remove={remove} />
          ))}
        </div>
      </div>
    </div>
  );
};

const CategoriesPage = ({ setPage, setActiveCat }) => (
  <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
    <h1 style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>All Categories</h1>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
      {CATEGORIES.map(cat => {
        const count = PRODUCTS.filter(p => p.category === cat.id).length;
        return (
          <div key={cat.id} onClick={() => { setActiveCat(cat.id); setPage("category"); }}
            style={{ background: G.white, borderRadius: 18, padding: 20, cursor: "pointer", display: "flex", gap: 14, alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", transition: "transform 0.2s" }}
            onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{ fontSize: 40 }}>{cat.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{cat.label}</div>
              <div style={{ fontSize: 12, color: G.muted, marginTop: 2 }}>{count} items</div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const CategoryPage = ({ categoryId, cart, add, remove, setPage }) => {
  const cat = CATEGORIES.find(c => c.id === categoryId);
  const products = PRODUCTS.filter(p => p.category === categoryId);
  return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <button onClick={() => setPage("categories")}
          style={{ background: G.white, border: "none", borderRadius: 12, width: 40, height: 40, fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: 20 }}>{cat?.icon} {cat?.label}</h1>
          <div style={{ color: G.muted, fontSize: 12 }}>{products.length} products</div>
        </div>
      </div>
      {products.length === 0 ? (
        <div style={{ textAlign: "center", padding: 60, color: G.muted }}>
          <div style={{ fontSize: 60 }}>📦</div>
          <div style={{ marginTop: 12, fontWeight: 600 }}>No products found</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {products.map(p => <ProductCard key={p.id} product={p} cart={cart} add={add} remove={remove} />)}
        </div>
      )}
    </div>
  );
};

const SearchPage = ({ query, cart, add, remove }) => {
  const results = query.length > 1
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.includes(query.toLowerCase()))
    : [];
  return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      {query.length <= 1 ? (
        <div>
          <h2 style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, color: G.muted }}>Popular Searches</h2>
          {["Milk", "Fruits", "Snacks", "Beverages", "Eggs", "Bread"].map(s => (
            <div key={s} style={{ padding: "12px 0", borderBottom: `1px solid ${G.border}`, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", color: G.muted }}>
              <span>🔍</span> {s}
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 60 }}>🔍</div>
          <div style={{ fontWeight: 700, fontSize: 18, marginTop: 12 }}>No results for "{query}"</div>
          <div style={{ color: G.muted, marginTop: 6 }}>Try a different search term</div>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 16, color: G.muted, fontSize: 13 }}>
            {results.length} results for "<strong style={{ color: G.text }}>{query}</strong>"
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
            {results.map(p => <ProductCard key={p.id} product={p} cart={cart} add={add} remove={remove} />)}
          </div>
        </>
      )}
    </div>
  );
};

const CartPage = ({ cart, add, remove, total, setPage }) => {
  const [ordered, setOrdered] = useState(false);
  const [countdown, setCountdown] = useState(600); // 10 minutes in seconds
  const items = Object.entries(cart).filter(([_, q]) => q > 0).map(([id, qty]) => ({
    product: PRODUCTS.find(p => p.id === +id), qty
  }));

  useEffect(() => {
    if (ordered) {
      const t = setInterval(() => setCountdown(c => c <= 1 ? (clearInterval(t), 0) : c - 1), 1000);
      return () => clearInterval(t);
    }
  }, [ordered]);

  const formatCountdown = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  if (ordered) return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh" }}>
      <div style={{ background: G.white, borderRadius: 24, padding: 40, textAlign: "center", width: "100%", boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontWeight: 800, fontSize: 24, color: G.green }}>Order Placed!</h2>
        <p style={{ color: G.muted, marginTop: 8 }}>Your order is being prepared</p>
        <div style={{ background: G.greenLight, borderRadius: 16, padding: "20px 30px", margin: "24px 0", display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
          <span style={{ fontSize: 36 }}>⚡</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 32, color: G.green, fontFamily: "'DM Mono', monospace" }}>{formatCountdown(countdown)}</div>
            <div style={{ color: G.muted, fontSize: 13 }}>estimated delivery (mm:ss)</div>
          </div>
        </div>
        <div style={{ background: G.bg, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: G.muted }}>
            <span>Order ID</span><span style={{ fontFamily: "'DM Mono', monospace", color: G.text }}>#BLK{Math.floor(Math.random()*90000+10000)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: G.muted, marginTop: 6 }}>
            <span>Amount Paid</span><span style={{ color: G.green, fontWeight: 700 }}>₹{total}</span>
          </div>
        </div>
        <button className="btn-bounce" onClick={() => setPage("home")}
          style={{ background: G.green, color: "white", border: "none", borderRadius: 14, padding: "14px 32px", fontWeight: 700, fontSize: 16, cursor: "pointer", width: "100%" }}>
          Continue Shopping →
        </button>
      </div>
    </div>
  );

  if (items.length === 0) return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 80 }}>🛒</div>
        <h2 style={{ fontWeight: 800, fontSize: 22, marginTop: 16 }}>Your cart is empty</h2>
        <p style={{ color: G.muted, marginTop: 8 }}>Add items to get started</p>
        <button className="btn-bounce" onClick={() => setPage("home")}
          style={{ background: G.green, color: "white", border: "none", borderRadius: 14, padding: "14px 32px", fontWeight: 700, fontSize: 16, cursor: "pointer", marginTop: 24 }}>
          Shop Now →
        </button>
      </div>
    </div>
  );

  const delivery = total >= 199 ? 0 : 25;
  const platformFee = 3;
  const finalTotal = total + delivery + platformFee;

  return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto" }}>
      {/* Delivery ETA banner */}
      <div style={{ background: G.green, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 24 }}>⚡</span>
        <div>
          <div style={{ color: "white", fontWeight: 700, fontSize: 15 }}>Delivery in 10 minutes</div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Your doorstep, Koramangala</div>
        </div>
      </div>

      <div style={{ padding: 16 }}>
        <h2 style={{ fontWeight: 800, fontSize: 20, marginBottom: 16 }}>My Cart ({items.length} items)</h2>

        {/* Items */}
        <div style={{ background: G.white, borderRadius: 18, overflow: "hidden", marginBottom: 16 }}>
          {items.map(({ product, qty }, i) => (
            <div key={product.id} style={{ padding: "14px 16px", borderBottom: i < items.length - 1 ? `1px solid ${G.border}` : "none", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 36 }}>{product.img}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{product.name}</div>
                <div style={{ color: G.muted, fontSize: 12 }}>{product.weight}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: G.green, marginTop: 2 }}>₹{product.price}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: G.green, borderRadius: 10, padding: "4px 8px" }}>
                <button className="qty-btn" style={{ background: "transparent", fontSize: 18 }} onClick={() => remove(product.id)}>−</button>
                <span style={{ color: "white", fontWeight: 700, minWidth: 16, textAlign: "center", fontFamily: "'DM Mono', monospace" }}>{qty}</span>
                <button className="qty-btn" style={{ background: "transparent" }} onClick={() => add(product.id)}>+</button>
              </div>
            </div>
          ))}
        </div>

        {/* Savings */}
        {total > 0 && (
          <div style={{ background: "#E8F5E9", borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span>🏷️</span>
            <span style={{ color: G.green, fontWeight: 600, fontSize: 13 }}>
              You save ₹{PRODUCTS.filter(p => cart[p.id]).reduce((s, p) => s + (p.mrp - p.price) * (cart[p.id] || 0), 0)} on this order!
            </span>
          </div>
        )}

        {/* Bill Details */}
        <div style={{ background: G.white, borderRadius: 18, padding: 16, marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Bill Details</h3>
          {[
            ["Items Total", `₹${total}`],
            ["Delivery Fee", delivery === 0 ? <span style={{ color: G.green }}>FREE</span> : `₹${delivery}`],
            ["Platform Fee", `₹${platformFee}`],
          ].map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: G.muted, marginBottom: 8 }}>
              <span>{label}</span><span style={{ color: G.text }}>{val}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px dashed ${G.border}`, paddingTop: 10, marginTop: 4, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>Grand Total</span>
            <span style={{ fontWeight: 800, fontSize: 16, color: G.green }}>₹{finalTotal}</span>
          </div>
          {delivery > 0 && <div style={{ fontSize: 11, color: G.muted, marginTop: 6 }}>Add ₹{199 - total} more for free delivery</div>}
        </div>

        {/* CTA */}
        <button className="btn-bounce" onClick={() => setOrdered(true)}
          style={{ background: G.green, color: "white", border: "none", borderRadius: 16, padding: "18px", fontWeight: 800, fontSize: 17, cursor: "pointer", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Proceed to Pay</span>
          <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 8, padding: "4px 12px" }}>₹{finalTotal}</span>
        </button>
      </div>
    </div>
  );
};

const OrdersPage = () => {
  const pastOrders = [
    { id: "BLK72910", date: "Today, 2:30 PM", items: ["Amul Milk", "Eggs", "Bread"], total: 172, status: "Delivered", time: "9 mins" },
    { id: "BLK68423", date: "Yesterday, 6:15 PM", items: ["Red Bull", "Lay's", "Coca-Cola"], total: 185, status: "Delivered", time: "8 mins" },
    { id: "BLK61107", date: "Feb 20, 11:00 AM", items: ["Chicken Breast", "Amul Butter", "Fortune Oil"], total: 499, status: "Delivered", time: "12 mins" },
  ];
  return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>My Orders</h1>
      {pastOrders.map(o => (
        <div key={o.id} style={{ background: G.white, borderRadius: 18, padding: 18, marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontWeight: 700, fontFamily: "'DM Mono', monospace", fontSize: 14 }}>#{o.id}</div>
              <div style={{ color: G.muted, fontSize: 12, marginTop: 2 }}>{o.date}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
              <span style={{ background: G.greenLight, color: G.green, borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>✓ {o.status}</span>
              <span style={{ fontSize: 11, color: G.muted }}>⚡ in {o.time}</span>
            </div>
          </div>
          <div style={{ color: G.muted, fontSize: 13, marginBottom: 10 }}>{o.items.join(", ")}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, color: G.green }}>₹{o.total}</span>
            <button style={{ border: `1.5px solid ${G.green}`, background: "transparent", color: G.green, borderRadius: 10, padding: "6px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Reorder</button>
          </div>
        </div>
      ))}
    </div>
  );
};

const AccountPage = ({ setPage }) => {
  const [saved, setSaved] = useState(false);
  return (
    <div className="page fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      {/* Profile */}
      <div style={{ background: `linear-gradient(135deg, ${G.green}, #1B5E20)`, borderRadius: 20, padding: 24, marginBottom: 20, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👤</div>
        <div>
          <div style={{ color: "white", fontWeight: 800, fontSize: 18 }}>Rahul Sharma</div>
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>rahul@example.com</div>
          <div style={{ background: G.yellow, color: G.text, borderRadius: 8, padding: "2px 10px", fontSize: 11, fontWeight: 700, display: "inline-block", marginTop: 6 }}>⚡ Blinkit Plus Member</div>
        </div>
      </div>

      {/* Delivery Address */}
      <div style={{ background: G.white, borderRadius: 18, padding: 18, marginBottom: 14 }}>
        <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>📍 Delivery Address</h3>
        <div style={{ color: G.text, fontSize: 14, lineHeight: 1.6 }}>
          12B, 3rd Floor, Sunshine Apartments<br/>
          Koramangala 5th Block, Bengaluru<br/>
          Karnataka — 560095
        </div>
        <button style={{ marginTop: 10, color: G.green, background: "none", border: "none", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Change Address →</button>
      </div>

      {/* Menu Items */}
      {[
        { icon: "💳", label: "Saved Payments" },
        { icon: "🎁", label: "Referral & Rewards" },
        { icon: "⭐", label: "Rate the App" },
        { icon: "🎧", label: "Help & Support" },
        { icon: "📜", label: "Terms & Privacy" },
      ].map(item => (
        <div key={item.label} style={{ background: G.white, borderRadius: 14, padding: "14px 18px", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
          onMouseOver={e => e.currentTarget.style.background = G.greenLight}
          onMouseOut={e => e.currentTarget.style.background = G.white}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontWeight: 600, fontSize: 14 }}>{item.label}</span>
          </div>
          <span style={{ color: G.muted }}>›</span>
        </div>
      ))}

      <button style={{ marginTop: 12, width: "100%", padding: 14, background: "#FEE", color: G.red, border: "none", borderRadius: 14, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
        Sign Out
      </button>
    </div>
  );
};

// ── APP ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [activeCat, setActiveCat] = useState(null);
  const [searchQ, setSearchQ] = useState("");
  const { cart, add, remove, total, count } = useCart();

  const navigate = useCallback((p) => { setPage(p); window.scrollTo(0, 0); }, []);

  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: G.bg }}>
        <Header page={page} setPage={navigate} cartCount={count} cartTotal={total} searchQ={searchQ} setSearchQ={setSearchQ} />

        <div className="slide-up" key={page + activeCat}>
          {page === "home" && <HomePage cart={cart} add={add} remove={remove} setPage={navigate} setActiveCat={setActiveCat} />}
          {page === "categories" && <CategoriesPage setPage={navigate} setActiveCat={setActiveCat} />}
          {page === "category" && <CategoryPage categoryId={activeCat} cart={cart} add={add} remove={remove} setPage={navigate} />}
          {page === "search" && <SearchPage query={searchQ} cart={cart} add={add} remove={remove} />}
          {page === "cart" && <CartPage cart={cart} add={add} remove={remove} total={total} setPage={navigate} />}
          {page === "orders" && <OrdersPage />}
          {page === "account" && <AccountPage setPage={navigate} />}
        </div>

        <BottomNav page={page} setPage={navigate} cartCount={count} />
      </div>
    </>
  );
}
