import { Link } from "react-router-dom";
import ProductCard from "../components.js/ProductCard";
import siteData from "../data.js/siteData";

const serviceBlocks = [
  {
    badge: "Zəmanət",
    title: "Satılan məhsullar üçün güvənli zəmanət",
    text: "Bütün orijinal məhsullar 1 il zəmanətlə satılır. Müştərinin rahatlığı və etibarı bizim üçün ön plandadır. Zəmanət müddəti ərzində hər cür texniki dəstək göstəririk.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    accent: "#0ea5e9",
  },
  {
    badge: "Trade-in",
    title: "Alış, satış və trade-in / barter xidməti",
    text: "İstifadə etdiyiniz cihazı satın, yeni modelə keçin və ya barter edin. Ədalətli qiymət, şəffaf proses, sürətli əməliyyat.",
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80",
    accent: "#8b5cf6",
  },
  {
    badge: "Sürətli proses",
    title: "Dəqiq, rahat və çevik sifariş prosesi",
    text: "Məhsulu seçirsən, sifarişini WhatsApp vasitəsilə göndərirsən. Sadə addımlar, sürətli cavab, rahat çatdırılma.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    accent: "#10b981",
  },
];

const trustItems = [
  {
    icon: "✓",
    title: "Orijinal məhsullar",
    text: "Yalnız orijinal, yoxlanılmış məhsullar.",
  },
  {
    icon: "🛡",
    title: "1 il zəmanət",
    text: "Bütün məhsullar üçün zəmanət xidməti.",
  },
  {
    icon: "♻",
    title: "Barter & Trade-in",
    text: "Alış-satış və dəyişim imkanları.",
  },
  {
    icon: "⚡",
    title: "Operativ dəstək",
    text: "Sürətli cavab, rahat sifariş prosesi.",
  },
];

export default function Home({ products, onAddToCart }) {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const categories = [...new Set(products.map((p) => p.category))];
  const brands = [...new Set(products.map((p) => p.brand))];

  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section className="hero">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-grid">
              <div>
                <div className="hero-kicker">Premium elektronika mağazası</div>
                <h1 className="page-title hero-title">
                  Orijinal texnika,
                  <br />
                  əminlik ilə.
                </h1>
                <p className="hero-sub">{siteData.businessDescription}</p>

                <div className="hero-actions">
                  <Link to="/products" className="btn btn-accent">
                    Məhsullara bax
                  </Link>
                  <Link to="/contact" className="btn btn-outline">
                    Əlaqə saxla
                  </Link>
                </div>

                <div className="hero-pills">
                  <span className="pill">Orijinal məhsullar</span>
                  <span className="pill">1 il zəmanət</span>
                  <span className="pill">Trade-in / barter</span>
                  <span className="pill">Sürətli dəstək</span>
                </div>
              </div>

              <div className="hero-trust-grid">
                {trustItems.map((item) => (
                  <div key={item.title} className="trust-card">
                    <span className="trust-icon">{item.icon}</span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Kateqoriyalar ─────────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Kateqoriyalar</h2>
            <p className="section-text">
              Əsas məhsul qruplarına sürətli keçid et.
            </p>
          </div>

          <div className="chip-row">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="chip"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brendlər ──────────────────────────── */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Brendlər</h2>
          </div>

          <div className="chip-row">
            {brands.map((brand) => (
              <Link
                key={brand}
                to={`/products?brand=${encodeURIComponent(brand)}`}
                className="chip chip-brand"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Xidmət blokları ───────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Niyə bizi seçirlər?</h2>
            <p className="section-text">
              Müştərinin etibarını artıran əsas üstünlüklər.
            </p>
          </div>

          <div className="service-grid">
            {serviceBlocks.map((block) => (
              <article key={block.title} className="service-card">
                <div className="service-img-wrap">
                  <img
                    src={block.image}
                    alt={block.title}
                    className="service-img"
                    loading="lazy"
                  />
                  <div className="service-overlay" />
                  <span
                    className="service-badge"
                    style={{ background: block.accent }}
                  >
                    {block.badge}
                  </span>
                </div>
                <div className="service-body">
                  <h3 className="service-title">{block.title}</h3>
                  <p className="service-text">{block.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Seçilmiş məhsullar ────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head-between">
            <div>
              <h2 className="section-title">Seçilmiş məhsullar</h2>
              <p className="section-text">
                Ən çox maraq oyandıran məhsullara nəzər sal.
              </p>
            </div>
            <Link to="/products" className="btn btn-secondary">
              Hamısına bax
            </Link>
          </div>

          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Barter CTA ────────────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="barter-banner card">
            <div className="barter-text">
              <h2 className="section-title">İkinci əl və barter imkanları</h2>
              <p className="section-text" style={{ marginBottom: 20 }}>
                İstifadə etdiyin məhsulu sat, dəyiş və ya yeni cihazla barter
                et. Seçim imkanlarını daha rahat, daha çevik edir.
              </p>
              <Link to="/contact" className="btn btn-accent">
                Əlaqə saxla
              </Link>
            </div>

            <div className="barter-side card">
              <h3>Güvənli alış təcrübəsi</h3>
              <p>
                AlmaCenterBaku orijinal məhsullar, zəmanət və çevik sifariş
                axını ilə müştəri üçün daha rahat bir alış-veriş təcrübəsi
                yaradır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Son CTA ───────────────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="cta-banner card">
            <h2 className="section-title" style={{ color: "#fff" }}>
              Uyğun məhsulu indi tap
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,.76)",
                marginBottom: 20,
                lineHeight: 1.7,
              }}
            >
              Geniş məhsul seçimi, aydın məhsul kartları və rahat əlaqə imkanı.
            </p>
            <Link to="/products" className="btn btn-accent">
              Bütün məhsullara bax
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
