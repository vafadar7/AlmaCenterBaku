import { Link } from "react-router-dom";
import { formatPrice, formatCondition } from "../utils/format";

export default function Cart({
  cartItems,
  totalPrice,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
}) {
  const handleRemove = (productId) => {
    const ok = window.confirm("Bu məhsulu səbətdən silmək istəyirsən?");
    if (ok) removeItem(productId);
  };

  const handleClear = () => {
    const ok = window.confirm("Bütün səbəti təmizləmək istəyirsən?");
    if (ok) clearCart();
  };

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="card empty-state">
            <h2>Səbət boşdur</h2>
            <p className="section-text">Hələ heç bir məhsul əlavə etməmisən.</p>
            <Link to="/products" className="btn btn-primary">
              Məhsullara bax
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            alignItems: "end",
            marginBottom: 18,
          }}
        >
          <div>
            <h1 className="page-title">Səbət</h1>
            <p className="section-text" style={{ marginTop: 10 }}>
              Səbətdəki məhsulları yoxla, miqdarı dəyiş və sifarişə keç.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClear}
          >
            Səbəti təmizlə
          </button>
        </div>

        <div
          className="grid"
          style={{
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: 18,
            alignItems: "start",
          }}
        >
          <div className="cart-list">
            {cartItems.map((item) => (
              <article key={item.id} className="card cart-item">
                <Link to={`/products/${item.slug}`}>
                  <img src={item.mainImage} alt={item.name} />
                </Link>

                <div>
                  <h3>
                    <Link to={`/products/${item.slug}`}>{item.name}</Link>
                  </h3>

                  <div className="product-meta">
                    <span className="badge badge-neutral">{item.brand}</span>
                    <span className="badge badge-accent">
                      {formatCondition(item.condition)}
                    </span>
                  </div>

                  <div className="section-text small">
                    Vahid qiymət: <strong>{formatPrice(item.price)}</strong>
                  </div>

                  <div className="small" style={{ marginTop: 8 }}>
                    Məhsul alt cəmi:{" "}
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                </div>

                <div
                  className="cart-item-actions"
                  style={{ display: "grid", gap: 10, justifyItems: "end" }}
                >
                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Azalt"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Artır"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleRemove(item.id)}
                  >
                    Sil
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="card cart-summary">
            <h2 className="section-title" style={{ marginBottom: 10 }}>
              Sifariş xülasəsi
            </h2>

            <div className="summary-row">
              <span>Ümumi məhsul sayı</span>
              <strong>
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </strong>
            </div>

            <div className="summary-row">
              <span>Ara cəm</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            <div className="summary-row">
              <span>Çatdırılma</span>
              <strong>WhatsApp-da razılaşdırılır</strong>
            </div>

            <div className="summary-row" style={{ marginTop: 18 }}>
              <span className="summary-total">Cəmi</span>
              <span className="summary-total">{formatPrice(totalPrice)}</span>
            </div>

            <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
              <Link to="/products" className="btn btn-secondary">
                Alış-verişə davam et
              </Link>
              <Link to="/checkout" className="btn btn-accent">
                Sifarişə keç
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
