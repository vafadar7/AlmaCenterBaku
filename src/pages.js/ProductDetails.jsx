
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { buildProductInquiryMessage, generateWhatsAppUrl, hasValidWhatsAppNumber } from "../utils/whatsapp";
import { formatCondition, formatPrice } from "../utils/format";

export default function ProductDetails({ products, onAddToCart }) {
  const { slug } = useParams();

  const product = products.find((item) => item.slug === slug);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product?.mainImage || "");

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (item) =>
          item.slug !== product.slug &&
          (item.brand === product.brand || item.category === product.category)
      )
      .slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="card empty-state">
            <h2>Məhsul tapılmadı</h2>
            <p className="section-text">Axtardığın məhsul mövcud deyil.</p>
            <Link to="/products" className="btn btn-primary">
              Məhsullara qayıt
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const gallery = Array.from(
    new Set([product.mainImage, ...(product.gallery || [])].filter(Boolean))
  );

  const currentImage = selectedImage || product.mainImage;

  const handleQuickInquiry = () => {
    if (!hasValidWhatsAppNumber()) {
      alert("WhatsApp nömrəsini `src/data.js/siteData.js` faylında rəqəmlə dəyiş.");
      return;
    }

    const url = generateWhatsAppUrl(buildProductInquiryMessage(product));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const increase = () => setQuantity((current) => Math.min((product.stock || 99), current + 1));
  const decrease = () => setQuantity((current) => Math.max(1, current - 1));

  return (
    <section className="section">
      <div className="container">
        <Link to="/products" className="small muted">
          ← Məhsullara qayıt
        </Link>

        <div className="details" style={{ marginTop: 16 }}>
          <div className="card" style={{ padding: 16 }}>
            <img
              src={currentImage}
              alt={product.name}
              className="product-image"
              style={{ borderRadius: 20 }}
            />

            <div className="gallery">
              {gallery.map((image) => (
                <img
                  key={image}
                  src={image}
                  alt={product.name}
                  className={`thumb ${selectedImage === image || (!selectedImage && image === product.mainImage) ? "active" : ""}`}
                  onClick={() => setSelectedImage(image)}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="product-meta">
              <span className="badge badge-neutral">{product.brand}</span>
              <span className="badge badge-accent">{product.category}</span>
              <span
                className={`badge ${
                  product.condition === "new" ? "badge-accent" : "badge-warning"
                }`}
              >
                {formatCondition(product.condition)}
              </span>
              {product.featured ? (
                <span className="badge badge-featured">Seçilmiş</span>
              ) : null}
            </div>

            <h1 className="detail-title">{product.name}</h1>

            <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <div className="product-price">{formatPrice(product.price)}</div>
              {product.oldPrice ? (
                <div className="old-price">{formatPrice(product.oldPrice)}</div>
              ) : null}
            </div>

            <p className="section-text" style={{ marginTop: 14 }}>
              {product.fullDescription}
            </p>

            <ul className="detail-list">
              <li>
                <span>Marka</span>
                <strong>{product.brand}</strong>
              </li>
              <li>
                <span>Kateqoriya</span>
                <strong>{product.category}</strong>
              </li>
              <li>
                <span>Vəziyyət</span>
                <strong>{formatCondition(product.condition)}</strong>
              </li>
              <li>
                <span>Zəmanət</span>
                <strong>{product.warranty}</strong>
              </li>
              <li>
                <span>Stok</span>
                <strong>{product.stock > 0 ? `Var (${product.stock})` : "Yoxdur"}</strong>
              </li>
            </ul>

            {product.specifications ? (
              <div style={{ marginTop: 22 }}>
                <h2 className="section-title" style={{ marginBottom: 12 }}>
                  Xüsusiyyətlər
                </h2>

                <ul className="detail-list">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key}>
                      <span>{key}</span>
                      <strong>{value}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div style={{ marginTop: 22 }}>
              <h2 className="section-title" style={{ marginBottom: 12 }}>
                Miqdar
              </h2>

              <div className="hero-actions" style={{ marginTop: 0 }}>
                <div className="quantity-control">
                  <button type="button" onClick={decrease} aria-label="Azalt">
                    −
                  </button>
                  <span>{quantity}</span>
                  <button type="button" onClick={increase} aria-label="Artır">
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onAddToCart(product, quantity)}
                >
                  Səbətə əlavə et
                </button>

                <button
                  type="button"
                  className="btn btn-accent"
                  onClick={handleQuickInquiry}
                >
                  WhatsApp ilə soruş
                </button>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 ? (
          <div style={{ marginTop: 44 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "end", marginBottom: 18 }}>
              <div>
                <h2 className="section-title" style={{ marginBottom: 6 }}>
                  Oxşar məhsullar
                </h2>
                <p className="section-text">Brend və ya kateqoriyaya görə digər seçimlər.</p>
              </div>
            </div>

            <div className="product-grid">
              {relatedProducts.map((item) => (
                <article key={item.id} className="card card-hover product-card">
                  <Link to={`/products/${item.slug}`}>
                    <img src={item.mainImage} alt={item.name} className="product-image" />
                  </Link>

                  <div className="product-body">
                    <div className="product-meta">
                      <span className="badge badge-neutral">{item.brand}</span>
                      <span className="badge badge-accent">{item.category}</span>
                    </div>

                    <h3 className="product-name">
                      <Link to={`/products/${item.slug}`}>{item.name}</Link>
                    </h3>

                    <div className="product-price-row">
                      <div className="product-price">{formatPrice(item.price)}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}