import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components.js/ProductCard";

export default function Products({ products, onAddToCart }) {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState(searchParams.get("brand") || "all");
  const [category, setCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [condition, setCondition] = useState(
    searchParams.get("condition") || "all"
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [storage, setStorage] = useState("all");
  const [ram, setRam] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const brandOptions = useMemo(
    () => ["all", ...new Set(products.map((p) => p.brand).filter(Boolean))],
    [products]
  );

  const categoryOptions = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const storageOptions = useMemo(() => {
    const vals = products.map((p) => p.storage).filter(Boolean);
    const unique = [...new Set(vals)].sort((a, b) => {
      const num = (s) => parseInt(String(s).replace(/\D/g, "")) || 0;
      return num(a) - num(b);
    });
    return ["all", ...unique];
  }, [products]);

  const ramOptions = useMemo(() => {
    const vals = products.map((p) => p.ram).filter(Boolean);
    const unique = [...new Set(vals)].sort((a, b) => {
      const num = (s) => parseInt(String(s).replace(/\D/g, "")) || 0;
      return num(a) - num(b);
    });
    return ["all", ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const result = products.filter((p) => {
      if (q) {
        const hay =
          `${p.name} ${p.brand} ${p.category} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (brand !== "all" && p.brand !== brand) return false;
      if (category !== "all" && p.category !== category) return false;
      if (condition !== "all" && p.condition !== condition) return false;
      if (minPrice !== "" && Number(p.price) < Number(minPrice)) return false;
      if (maxPrice !== "" && Number(p.price) > Number(maxPrice)) return false;
      if (storage !== "all" && p.storage !== storage) return false;
      if (ram !== "all" && p.ram !== ram) return false;
      if (inStockOnly && Number(p.stock) <= 0) return false;
      return true;
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "popular":
          return (
            Number(b.popular) - Number(a.popular) ||
            new Date(b.createdAt) - new Date(a.createdAt)
          );
        default:
          return (
            Number(b.featured) - Number(a.featured) ||
            Number(b.popular) - Number(a.popular) ||
            new Date(b.createdAt) - new Date(a.createdAt)
          );
      }
    });
  }, [
    products,
    search,
    brand,
    category,
    condition,
    minPrice,
    maxPrice,
    storage,
    ram,
    inStockOnly,
    sortBy,
  ]);

  const reset = () => {
    setSearch("");
    setBrand("all");
    setCategory("all");
    setCondition("all");
    setMinPrice("");
    setMaxPrice("");
    setStorage("all");
    setRam("all");
    setInStockOnly(false);
    setSortBy("featured");
  };

  const hasActiveFilters =
    search ||
    brand !== "all" ||
    category !== "all" ||
    condition !== "all" ||
    minPrice ||
    maxPrice ||
    storage !== "all" ||
    ram !== "all" ||
    inStockOnly;

  return (
    <section className="section">
      <div className="container">
        <div className="products-header">
          <div>
            <h1 className="page-title">Məhsullar</h1>
            <p className="section-text" style={{ marginTop: 10 }}>
              Uyğun məhsulu axtarış, filtr və sıralama ilə rahat tap.
            </p>
          </div>

          <Link to="/cart" className="btn btn-secondary">
            Səbətə bax
          </Link>
        </div>

        <div className="filter-panel card">
          <div className="filter-row">
            <div className="filter-search">
              <label className="filter-label">Axtarış</label>
              <input
                className="input"
                type="search"
                placeholder="Məhsul, marka, kateqoriya..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div>
              <label className="filter-label">Marka</label>
              <select
                className="select"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                {brandOptions.map((o) => (
                  <option key={o} value={o}>
                    {o === "all" ? "Bütün markalar" : o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="filter-label">Kateqoriya</label>
              <select
                className="select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categoryOptions.map((o) => (
                  <option key={o} value={o}>
                    {o === "all" ? "Bütün kateqoriyalar" : o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="filter-label">Vəziyyət</label>
              <select
                className="select"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option value="all">Hamısı</option>
                <option value="new">Yeni</option>
                <option value="used">İşlənmiş</option>
              </select>
            </div>

            <div>
              <label className="filter-label">Daxili yaddaş</label>
              <select
                className="select"
                value={storage}
                onChange={(e) => setStorage(e.target.value)}
              >
                {storageOptions.map((o) => (
                  <option key={o} value={o}>
                    {o === "all" ? "Bütün yaddaşlar" : o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="filter-label">Operativ yaddaş</label>
              <select
                className="select"
                value={ram}
                onChange={(e) => setRam(e.target.value)}
              >
                {ramOptions.map((o) => (
                  <option key={o} value={o}>
                    {o === "all" ? "Bütün RAM" : o}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filter-row filter-row-2">
            <div className="filter-price-group">
              <label className="filter-label">Qiymət aralığı</label>
              <div className="price-range">
                <input
                  className="input"
                  type="number"
                  placeholder="Min AZN"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <span className="price-sep">—</span>
                <input
                  className="input"
                  type="number"
                  placeholder="Maks AZN"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="filter-label">Sıralama</label>
              <select
                className="select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Seçilmiş</option>
                <option value="popular">Məşhur</option>
                <option value="newest">Ən yeni</option>
                <option value="price-low">Qiymət: aşağıdan yuxarı</option>
                <option value="price-high">Qiymət: yuxarıdan aşağı</option>
              </select>
            </div>

            <label className="filter-stock-label">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              <span>Yalnız stokda olanlar</span>
            </label>

            <div className="filter-actions">
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={reset}
                >
                  Filtrləri sıfırla
                </button>
              )}
              <Link to="/contact" className="btn btn-ghost">
                Kömək lazımdır?
              </Link>
            </div>
          </div>
        </div>

        <div className="products-meta">
          <p className="section-text">
            <strong>{filtered.length}</strong> məhsul tapıldı
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-icon">🔍</div>
            <h2>Məhsul tapılmadı</h2>
            <p className="section-text">Filtrləri dəyiş və yenidən yoxla.</p>
            <button type="button" className="btn btn-accent" onClick={reset}>
              Filtrləri sıfırla
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
