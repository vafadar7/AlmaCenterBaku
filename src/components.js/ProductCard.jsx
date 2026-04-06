import { Link } from "react-router-dom";
import { formatPrice, formatCondition, truncateText } from "../utils/format";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card card card-hover">
      <Link
        to={`/products/${product.slug}`}
        className="product-img-link"
        aria-label={product.name}
      >
        <img
          src={product.mainImage}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        {product.oldPrice && <span className="sale-badge">Endirim</span>}
        {product.condition === "used" && (
          <span className="used-badge">İşlənmiş</span>
        )}
      </Link>

      <div className="product-body">
        <div className="product-meta">
          <span className="badge badge-neutral">{product.brand}</span>
          {product.featured && (
            <span className="badge badge-featured">Seçilmiş</span>
          )}
        </div>

        <h3 className="product-name">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        {(product.ram || product.storage) && (
          <div className="product-specs">
            {product.ram && (
              <span className="spec-chip">{product.ram} RAM</span>
            )}
            {product.storage && (
              <span className="spec-chip">{product.storage}</span>
            )}
          </div>
        )}

        <p className="product-desc">
          {truncateText(product.shortDescription, 90)}
        </p>

        <div className="product-price-row">
          <div>
            <div className="product-price">{formatPrice(product.price)}</div>
            {product.oldPrice && (
              <div className="old-price">{formatPrice(product.oldPrice)}</div>
            )}
          </div>
          <span
            className={`stock-dot ${
              Number(product.stock) > 0 ? "in-stock" : "out-stock"
            }`}
          >
            {Number(product.stock) > 0 ? "Stokda var" : "Stokda yox"}
          </span>
        </div>

        <div className="product-actions">
          <Link
            to={`/products/${product.slug}`}
            className="btn btn-secondary btn-sm"
          >
            Ətraflı bax
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onAddToCart?.(product, 1)}
            disabled={Number(product.stock) <= 0}
          >
            Səbətə əlavə et
          </button>
        </div>
      </div>
    </article>
  );
}
