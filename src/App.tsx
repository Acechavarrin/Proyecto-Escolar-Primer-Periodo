import { useState, useEffect, useRef } from "react";
import "./App.css";

// ── TIPOS ──────────────────────────────────────────
type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  unit?: string;
  tag?: string;
};

type Category = {
  id: string;
  label: string;
  emoji: string;
  color: string;
  accent: string;
  items: Product[];
};

type View = "inicio" | "productos";

type OrderForm = {
  nombre: string;
  direccion: string;
  telefono: string;
  notas: string;
};

// ── DATOS ──────────────────────────────────────────
const categories: Category[] = [
  {
    id: "frutas",
    label: "Frutas",
    emoji: "🍎",
    color: "#fff5f5",
    accent: "#e63946",
    items: [
      { id: 1,  name: "Manzana",   price: 2000, unit: "und",   tag: "Popular", image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&q=80" },
      { id: 2,  name: "Banano",    price: 1500, unit: "und",   image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80" },
      { id: 3,  name: "Fresa",     price: 3500, unit: "1 L",   tag: "Fresco", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&q=80" },
      { id: 4,  name: "Uva",       price: 4000, unit: "1 L",   image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300&q=80" },
      { id: 5,  name: "Sandía",    price: 6000, unit: "und",   image: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?w=300&q=80" },
      { id: 6,  name: "Naranja",   price: 1800, unit: "und",   tag: "Vitamina C", image:"https://th.bing.com/th/id/R.d3e0d080be7540e66f060146b1a279f8?rik=GkQ5em5hMKN1hg&pid=ImgRaw&r=0" },
      { id: 7,  name: "Durazno",   price: 2500, unit: "und",   image: "https://tse3.mm.bing.net/th/id/OIP.SgRn0wiwdGkL-5OWBEfwlQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { id: 8,  name: "Piña",      price: 5000, unit: "und",   image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=300&q=80" },
      { id: 9,  name: "Mango",     price: 2200, unit: "und",   tag: "Tropical", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&q=80" },
      { id: 10, name: "Melón",     price: 5500, unit: "und",   image: "https://images.unsplash.com/photo-1571575173700-afb9492437b7?w=300&q=80" },
      { id: 11, name: "Cereza",    price: 6000, unit: "250 g", tag: "Premium", image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=300&q=80" },
      { id: 12, name: "Pera",      price: 2300, unit: "und",   image: "https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?w=300&q=80" },
      { id: 13, name: "Kiwi",      price: 3000, unit: "und",   image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=300&q=80" },
      { id: 14, name: "Limón",     price: 800,  unit: "und",   image: "https://images.unsplash.com/photo-1590502593747-42a996133562?w=300&q=80" },
      { id: 15, name: "Coco",      price: 4000, unit: "und",   image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=300&q=80" },
      { id: 16, name: "Mandarina", price: 1200, unit: "und",   image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=300&q=80" },
      { id: 17, name: "Papaya",    price: 4500, unit: "und",   tag: "Tropical", image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=300&q=80" },
      { id: 18, name: "Guanábana", price: 7000, unit: "und",   tag: "Especial", image: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?w=300&q=80" },
      { id: 19, name: "Mora",      price: 3200, unit: "1 L",   image: "https://images.unsplash.com/photo-1615218370629-cec3518d4af5?w=300&q=80" },
      { id: 20, name: "Maracuyá",  price: 2800, unit: "und",   tag: "Exótico", image: "https://images.unsplash.com/photo-1604495772376-9657b4b8a73a?w=300&q=80" },
    ],
  },
  {
    id: "verduras",
    label: "Verduras",
    emoji: "🥦",
    color: "#f0fdf4",
    accent: "#2d6a4f",
    items: [
      { id: 21, name: "Zanahoria",  price: 1200, unit: "und",    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80" },
      { id: 22, name: "Lechuga",    price: 1800, unit: "und",    tag: "Fresco", image: "https://images.unsplash.com/photo-1622205313162-be1d5712a43f?w=300&q=80" },
      { id: 23, name: "Aguacate",   price: 5000, unit: "und",    tag: "Popular", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300&q=80" },
      { id: 24, name: "Tomate",     price: 3600, unit: "1 L",    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&q=80" },
      { id: 25, name: "Brócoli",    price: 2200, unit: "und",    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&q=80" },
      { id: 26, name: "Maíz",       price: 1400, unit: "bolsa",  image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&q=80" },
      { id: 27, name: "Pepino",     price: 1300, unit: "und",    image: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?w=300&q=80" },
      { id: 28, name: "Cebolla",    price: 3900, unit: "1 L",    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300&q=80" },
      { id: 29, name: "Ajo",        price: 2500, unit: "cabeza", image: "https://images.unsplash.com/photo-1617692855027-33b14f061079?w=300&q=80" },
      { id: 30, name: "Espinaca",   price: 2000, unit: "bolsa",  tag: "Saludable", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80" },
      { id: 31, name: "Pimentón",   price: 2800, unit: "und",    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&q=80" },
      { id: 32, name: "Berenjena",  price: 3200, unit: "und",    image: "https://images.unsplash.com/photo-1613743983303-b3e89f8a2b80?w=300&q=80" },
      { id: 33, name: "Calabaza",   price: 4000, unit: "und",    image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=300&q=80" },
      { id: 34, name: "Apio",       price: 1800, unit: "rama",   image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=300&q=80" },
      { id: 35, name: "Remolacha",  price: 2100, unit: "und",    image: "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=300&q=80" },
      { id: 36, name: "Papa",       price: 3000, unit: "1 kg",   tag: "Esencial", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&q=80" },
      { id: 37, name: "Yuca",       price: 2500, unit: "1 kg",   image: "https://tse1.explicit.bing.net/th/id/OIP.9yCrC0-SYeniWGRezZ1hHwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { id: 38, name: "Habichuela", price: 2200, unit: "250 g",  image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=300&q=80" },
      { id: 39, name: "Cilantro",   price: 1000, unit: "rama",   image: "https://images.cookforyourlife.org/wp-content/uploads/2016/11/cilantro.jpg" },
      { id: 40, name: "Acelga",     price: 1700, unit: "und",    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80" },
    ],
  },
  {
    id: "granos",
    label: "Granos y Cereales",
    emoji: "🌾",
    color: "#fffbeb",
    accent: "#92400e",
    items: [
      { id: 41, name: "Arroz",          price: 4500, unit: "1 kg",  tag: "Esencial", image: "https://www.arrozsos.es/wp-content/uploads/2023/02/uncooked-white-rice-background-2022-12-15-21-18-29-utc-1-1024x736.jpg" },
      { id: 42, name: "Frijol negro",   price: 4000, unit: "500 g", image: "https://patijinich.com/es/wp-content/uploads/sites/3/2011/04/Frijoles-Negros-main.jpg" },
      { id: 43, name: "Lenteja",        price: 3800, unit: "500 g", image: "https://foodstrend.com/wp-content/uploads/2022/01/7-2.jpg" },
      { id: 44, name: "Garbanzo",       price: 4200, unit: "500 g", image: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=300&q=80" },
      { id: 45, name: "Maíz pira",      price: 3000, unit: "500 g", image: "https://tse2.mm.bing.net/th/id/OIP.AeBqKZ2gIWcndEcSH-AZIAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { id: 46, name: "Avena",          price: 3500, unit: "500 g", tag: "Saludable", image: "https://granvita.com/wp-content/uploads/2021/01/avena-es-supercereal-granvita-portada.jpg" },
      { id: 47, name: "Quinua",         price: 7000, unit: "500 g", tag: "Superfood", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&q=80" },
      { id: 48, name: "Arveja",         price: 3500, unit: "500 g", image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=300&q=80" },
      { id: 49, name: "Trigo",          price: 3200, unit: "500 g", image: "https://www.infoescola.com/wp-content/uploads/2010/12/trigo_116527159.jpg" },
      { id: 50, name: "Cebada",         price: 2900, unit: "500 g", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&q=80" },
      { id: 51, name: "Frijol rojo",    price: 4100, unit: "500 g", image: "https://images.unsplash.com/photo-1611843467160-25afb8df1074?w=300&q=80" },
      { id: 52, name: "Maíz amarillo",  price: 2800, unit: "500 g", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&q=80" },
      { id: 53, name: "Soya",           price: 5000, unit: "500 g", tag: "Proteína", image: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=300&q=80" },
      { id: 54, name: "Mijo",           price: 4500, unit: "500 g", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&q=80" },
      { id: 55, name: "Palomitas",      price: 2500, unit: "bolsa", image: "https://cdn.pixabay.com/photo/2015/03/24/00/46/food-686922_1280.jpg" },
      { id: 56, name: "Granola",        price: 6000, unit: "300 g", tag: "Premium", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&q=80" },
      { id: 57, name: "Arroz integral", price: 5000, unit: "1 kg",  tag: "Integral", image: "https://okdiario.com/img/2019/02/21/receta-de-arroz-integral-con-verduras-y-pollo-1-655x368.jpg" },
      { id: 58, name: "Harina de maíz", price: 3500, unit: "500 g", image: "https://mejorconsalud.as.com/wp-content/uploads/2020/11/harina-maiz.jpg" },
      { id: 59, name: "Chía",           price: 5500, unit: "250 g", tag: "Superfood", image: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=300&q=80" },
      { id: 60, name: "Linaza",         price: 4800, unit: "250 g", image: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=300&q=80" },
    ],
  },
];

const allProducts = categories.flatMap((c) => c.items);
const DOMICILIO = 3000;
const fmt = (n: number) => "$" + n.toLocaleString("es-CO");
const STORAGE_KEY = "fruver_cart_v2";

function loadCart(): Record<number, number> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return Object.fromEntries(allProducts.map((p) => [p.id, 0]));
}

function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div className={`toast ${visible ? "toast-show" : ""}`}>
      <span className="toast-icon">✓</span>
      {message}
    </div>
  );
}

function ProductCard({
  product, qty, onChangeQty, onAdd,
}: {
  product: Product; qty: number;
  onChangeQty: (id: number, delta: number) => void;
  onAdd: (id: number) => void;
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  return (
    <div className="card">
      <div className="card-img-wrap">
        {!imgLoaded && <div className="card-img-skeleton" />}
        <img src={product.image} alt={product.name}
          className={`card-img ${imgLoaded ? "card-img-loaded" : ""}`}
          onLoad={() => setImgLoaded(true)} loading="lazy" />
        {product.tag && <span className="card-tag">{product.tag}</span>}
        {qty > 0 && <span className="card-badge">{qty}</span>}
      </div>
      <div className="card-body">
        <div className="card-name">{product.name}</div>
        {product.unit && <div className="card-unit">{product.unit}</div>}
        <div className="card-price">{fmt(product.price)}</div>
        <div className="card-actions">
          <div className="qty-control">
            <button className="qty-btn" onClick={() => onChangeQty(product.id, -1)} disabled={qty === 0}>−</button>
            <span className="qty-num">{qty}</span>
            <button className="qty-btn" onClick={() => onChangeQty(product.id, +1)}>+</button>
          </div>
          <button className="add-btn" onClick={() => onAdd(product.id)}>
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Carousel({ category, quantities, onChangeQty, onAdd }: {
  category: Category; quantities: Record<number, number>;
  onChangeQty: (id: number, delta: number) => void;
  onAdd: (id: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const checkScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  const slide = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <div className="category-section" style={{ "--accent": category.accent } as React.CSSProperties}>
      <div className="section-header">
        <div className="section-left">
          <span className="section-emoji">{category.emoji}</span>
          <div>
            <h2 className="section-title">{category.label}</h2>
            <p className="section-count">{category.items.length} productos disponibles</p>
          </div>
        </div>
        <div className="nav-arrows">
          <button className="arrow-btn" onClick={() => slide(-1)} disabled={!canLeft}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button className="arrow-btn" onClick={() => slide(1)} disabled={!canRight}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>
      <div className="carousel-wrap" ref={trackRef}>
        {category.items.map((p) => (
          <ProductCard key={p.id} product={p} qty={quantities[p.id] ?? 0}
            onChangeQty={onChangeQty} onAdd={onAdd} />
        ))}
      </div>
    </div>
  );
}

function OrderModal({ onConfirm, onCancel, total }: {
  onConfirm: (form: OrderForm) => void;
  onCancel: () => void; total: number;
}) {
  const [form, setForm] = useState<OrderForm>({ nombre: "", direccion: "", telefono: "", notas: "" });
  const [errors, setErrors] = useState<Partial<OrderForm>>({});

  const validate = () => {
    const e: Partial<OrderForm> = {};
    if (!form.nombre.trim())    e.nombre    = "Ingresa tu nombre";
    if (!form.direccion.trim()) e.direccion = "Ingresa tu dirección";
    if (!form.telefono.trim())  e.telefono  = "Ingresa tu teléfono";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => { if (validate()) onConfirm(form); };

  const field = (key: keyof OrderForm, label: string, placeholder: string, type = "text", isTextarea = false) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {isTextarea ? (
        <textarea className={`form-input form-textarea ${errors[key] ? "form-error-field" : ""}`}
          placeholder={placeholder} value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} rows={3} />
      ) : (
        <input className={`form-input ${errors[key] ? "form-error-field" : ""}`}
          type={type} placeholder={placeholder} value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
      )}
      {errors[key] && <span className="form-err-msg">⚠ {errors[key]}</span>}
    </div>
  );

  return (
    <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="order-modal">
        <div className="order-modal-header">
          <div>
            <h3 className="modal-title">Datos de entrega</h3>
            <p className="modal-subtitle">Completa para finalizar tu pedido</p>
          </div>
          <button className="close-btn" onClick={onCancel}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="order-modal-body">
          {field("nombre",    "Nombre completo",              "Ej. María García")}
          {field("direccion", "Dirección de entrega",         "Barrio, calle, número…")}
          {field("telefono",  "Teléfono de contacto",         "Ej. 3001234567", "tel")}
          {field("notas",     "Notas adicionales (opcional)", "Indicaciones especiales…", "text", true)}
          <div className="order-total-box">
            <div className="order-total-row">
              <span>Total a pagar</span>
              <span className="order-total-val">{fmt(total)}</span>
            </div>
            <p className="order-total-note">Incluye domicilio {fmt(DOMICILIO)}</p>
          </div>
        </div>
        <div className="order-modal-footer">
          <button className="btn-cancel" onClick={onCancel}>Volver</button>
          <button className="btn-confirm" onClick={handleSubmit}>
            <span>Confirmar pedido</span><span>🎉</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [view, setView]             = useState<View>("inicio");
  const [cartOpen, setCartOpen]     = useState(false);
  const [quantities, setQuantities] = useState<Record<number, number>>(loadCart);
  const [search, setSearch]         = useState("");
  const [toastMsg, setToastMsg]     = useState("");
  const [toastVisible, setToastVisible]     = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [pedidoEnviado, setPedidoEnviado]   = useState(false);
  const [activeFilter, setActiveFilter]     = useState<string>("todos");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
  }, [quantities]);

  const showToast = (msg: string) => {
    setToastMsg(msg); setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2500);
  };

  const changeQty = (id: number, delta: number) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));

  const addToCart = (id: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, prev[id] ?? 0) }));
    const prod = allProducts.find((p) => p.id === id);
    showToast(`${prod?.name} agregado al carrito`);
  };

  const removeFromCart = (id: number) =>
    setQuantities((prev) => ({ ...prev, [id]: 0 }));

  const clearCart = () =>
    setQuantities(Object.fromEntries(allProducts.map((p) => [p.id, 0])));

  const finalizarPedido = (form: OrderForm) => {
    console.log("Pedido:", form);
    clearCart(); setShowOrderModal(false); setCartOpen(false);
    setPedidoEnviado(true);
    showToast("¡Pedido enviado con éxito!");
    setTimeout(() => setPedidoEnviado(false), 5000);
  };

  const cartItems  = allProducts.filter((p) => quantities[p.id] > 0);
  const totalItems = cartItems.reduce((s, p) => s + quantities[p.id], 0);
  const subtotal   = cartItems.reduce((s, p) => s + p.price * quantities[p.id], 0);

  const searchLower = search.toLowerCase();
  const filteredCategories = categories
    .filter((cat) => activeFilter === "todos" || cat.id === activeFilter)
    .map((cat) => ({ ...cat, items: cat.items.filter((p) => p.name.toLowerCase().includes(searchLower)) }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="page">
      <Toast message={toastMsg} visible={toastVisible} />
      <nav className="navbar">
        <div className="nav-brand" onClick={() => setView("inicio")}>
          <div className="nav-logo">🌿</div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">Fruver</span>
            <span className="nav-brand-tag">Online</span>
          </div>
        </div>
        <div className="nav-links">
          <button className={`nav-link ${view === "inicio" ? "nav-active" : ""}`} onClick={() => setView("inicio")}>Inicio</button>
          <button className={`nav-link ${view === "productos" ? "nav-active" : ""}`} onClick={() => setView("productos")}>Productos</button>
        </div>
        <button className="nav-cart-btn" onClick={() => setCartOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>Carrito</span>
          {totalItems > 0 && <span className="cart-pill">{totalItems}</span>}
        </button>
      </nav>

      {view === "inicio" && (
        <div className="home">
          <div className="hero">
            <div className="hero-content">
              <div className="hero-badge">🌱 Del campo a tu mesa</div>
              <h1 className="hero-title">Frutas & verduras<br /><em>frescas</em> cada día</h1>
              <p className="hero-desc">Los mejores productos directamente del campo. Entrega rápida, calidad garantizada.</p>
              <div className="hero-btns">
                <button className="hero-cta" onClick={() => setView("productos")}>
                  Ver productos
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
                <button className="hero-sec" onClick={() => setCartOpen(true)}>
                  Ver carrito {totalItems > 0 && `(${totalItems})`}
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-img-grid">
                <div className="hig-1"><img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80" alt="Frutas frescas"/></div>
                <div className="hig-2"><img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80" alt="Verduras"/></div>
                <div className="hig-3"><img src="https://1.bp.blogspot.com/-i94uQHrFc-o/UrCpyUJYMcI/AAAAAAAAU3g/uW-lU-oByX8/s1600/frutas-en-canastas.jpg" alt="Granos"/></div>
                <div className="hig-4"><img src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80" alt="Frutas variadas"/></div>
              </div>
            </div>
          </div>
          <div className="features">
            {[
              { icon: "🚚", title: "Domicilio", sub: `Solo ${fmt(DOMICILIO)}`, desc: "Entrega rápida a tu puerta" },
              { icon: "🌱", title: "100% Fresco", sub: "Recién cosechado", desc: "Directo del productor" },
              { icon: "💳", title: "Fácil pago", sub: "Efectivo o Nequi", desc: "Múltiples métodos" },
              { icon: "⭐", title: "Calidad", sub: "Garantizada", desc: "Selección cuidadosa" },
            ].map((f, i) => (
              <div className="feat-card" key={i}>
                <div className="feat-icon">{f.icon}</div>
                <div className="feat-title">{f.title}</div>
                <div className="feat-sub">{f.sub}</div>
                <div className="feat-desc">{f.desc}</div>
              </div>
            ))}
          </div>
          <div className="cats-preview">
            <h2 className="section-heading">Explora por categoría</h2>
            <div className="cats-grid">
              {categories.map((cat) => (
                <button key={cat.id} className="cat-card"
                  style={{ "--cat-accent": cat.accent } as React.CSSProperties}
                  onClick={() => { setView("productos"); setActiveFilter(cat.id); }}>
                  <span className="cat-emoji">{cat.emoji}</span>
                  <span className="cat-label">{cat.label}</span>
                  <span className="cat-count">{cat.items.length} productos</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "productos" && (
        <div className="prods-page">
          <div className="prods-header">
            <div>
              <h1 className="prods-title">Nuestros productos</h1>
              <p className="prods-sub">Selecciona la cantidad y agrégalos a tu carrito</p>
            </div>
            <div className="search-wrap">
              <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input className="search-input" type="text" placeholder="Buscar producto…"
                value={search} onChange={(e) => setSearch(e.target.value)} />
              {search && (
                <button className="search-clear" onClick={() => setSearch("")}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              )}
            </div>
          </div>
          <div className="filter-chips">
            {[{ id: "todos", label: "Todos", emoji: "🛒" }, ...categories.map(c => ({ id: c.id, label: c.label, emoji: c.emoji }))].map((f) => (
              <button key={f.id} className={`chip ${activeFilter === f.id ? "chip-active" : ""}`}
                onClick={() => setActiveFilter(f.id)}>
                {f.emoji} {f.label}
              </button>
            ))}
          </div>
          {filteredCategories.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>Sin resultados</h3>
              <p>No encontramos "<strong>{search}</strong>"</p>
              <button className="btn-link" onClick={() => setSearch("")}>Ver todos los productos</button>
            </div>
          ) : (
            filteredCategories.map((cat) => (
              <Carousel key={cat.id} category={cat} quantities={quantities}
                onChangeQty={changeQty} onAdd={addToCart} />
            ))
          )}
        </div>
      )}

      {pedidoEnviado && (
        <div className="pedido-banner">
          <span>🎉</span><span>¡Pedido enviado! Pronto nos comunicamos contigo.</span>
        </div>
      )}

      <footer className="footer">
        <div className="footer-brand">🌿 Fruver Online</div>
        <p className="footer-text">Del campo a tu mesa — Entrega a domicilio</p>
        <span className="footer-badge">© 2026</span>
      </footer>

      {cartOpen && (
        <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}>
          <div className="cart-panel">
            <div className="cart-panel-header">
              <div>
                <h3 className="cart-title">Tu carrito</h3>
                {totalItems > 0 && <p className="cart-subtitle">{totalItems} producto{totalItems !== 1 ? "s" : ""}</p>}
              </div>
              <button className="close-btn" onClick={() => setCartOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <div className="cart-empty-icon">🛒</div>
                <h4>Carrito vacío</h4>
                <p>Agrega productos para comenzar</p>
                <button className="btn-link" onClick={() => { setCartOpen(false); setView("productos"); }}>Ver productos →</button>
              </div>
            ) : (
              <>
                <ul className="cart-list">
                  {cartItems.map((p) => (
                    <li key={p.id} className="cart-item-row">
                      <img src={p.image} alt={p.name} className="ci-img" />
                      <div className="ci-info">
                        <div className="ci-name">{p.name}</div>
                        <div className="ci-sub">{fmt(p.price)} {p.unit && `· ${p.unit}`}</div>
                        <div className="ci-qty">
                          <button className="ci-qty-btn" onClick={() => changeQty(p.id, -1)}>−</button>
                          <span>{quantities[p.id]}</span>
                          <button className="ci-qty-btn" onClick={() => changeQty(p.id, +1)}>+</button>
                        </div>
                      </div>
                      <div className="ci-right">
                        <span className="ci-price">{fmt(p.price * quantities[p.id])}</span>
                        <button className="ci-remove" onClick={() => removeFromCart(p.id)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="cart-summary">
                  <div className="cart-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
                  <div className="cart-row"><span>Domicilio</span><span>{fmt(DOMICILIO)}</span></div>
                  <div className="cart-row cart-total"><span>Total</span><span>{fmt(subtotal + DOMICILIO)}</span></div>
                </div>
                <button className="clear-cart-btn" onClick={clearCart}>Vaciar carrito</button>
              </>
            )}
            <button className="checkout-btn" disabled={cartItems.length === 0}
              onClick={() => { setCartOpen(false); setShowOrderModal(true); }}>
              Finalizar pedido →
            </button>
          </div>
        </div>
      )}

      {showOrderModal && (
        <OrderModal total={subtotal + DOMICILIO} onConfirm={finalizarPedido}
          onCancel={() => { setShowOrderModal(false); setCartOpen(true); }} />
      )}
    </div>
  );
}

export default App;