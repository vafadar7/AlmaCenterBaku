import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: "iPhone 13", price: "1399 AZN" },
    { id: 2, name: "Samsung Galaxy S23", price: "1699 AZN" },
    { id: 3, name: "Redmi Note 13", price: "599 AZN" },
    { id: 4, name: "Dyson Airwrap", price: "1299 AZN" },
  ];

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f6f6f6",
        minHeight: "100vh",
        color: "#111",
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "#fff",
          padding: "18px 24px",
          borderBottom: "1px solid #e5e5e5",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 10,
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <h2
          style={{ margin: 0, cursor: "pointer" }}
          onClick={() => setPage("home")}
        >
          AlmaCenter<span style={{ color: "#0ea5e9" }}>Baku</span>
        </h2>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => setPage("home")}
            style={navBtn(page === "home")}
          >
            Ana Səhifə
          </button>
          <button
            onClick={() => setPage("products")}
            style={navBtn(page === "products")}
          >
            Məhsullar
          </button>
          <button
            onClick={() => setPage("contact")}
            style={navBtn(page === "contact")}
          >
            Əlaqə
          </button>
          <button
            onClick={() => setPage("cart")}
            style={navBtn(page === "cart")}
          >
            Səbət ({cartCount})
          </button>
        </div>
      </header>

      {/* Home */}
      {page === "home" && (
        <>
          <section
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "60px 20px 40px",
            }}
          >
            <div
              style={{
                background: "#111",
                color: "white",
                borderRadius: "24px",
                padding: "50px 30px",
              }}
            >
              <h1 style={{ fontSize: "42px", marginBottom: "16px" }}>
                Orijinal texnika, əminlik ilə.
              </h1>
              <p
                style={{
                  fontSize: "18px",
                  color: "#d4d4d4",
                  maxWidth: "700px",
                  lineHeight: "1.6",
                }}
              >
                Apple, Samsung, Redmi, Dyson, iPad, MacBook məhsullarının satış
                ünvanı. 1 il zəmanət ilə orijinal məhsullar.
              </p>

              <div
                style={{
                  marginTop: "24px",
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() => setPage("products")}
                  style={{
                    background: "#0ea5e9",
                    color: "white",
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontSize: "16px",
                  }}
                >
                  Məhsullara bax
                </button>

                <button
                  onClick={() => setPage("contact")}
                  style={{
                    background: "transparent",
                    color: "white",
                    border: "1px solid #555",
                    padding: "12px 20px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontSize: "16px",
                  }}
                >
                  Əlaqə saxla
                </button>
              </div>
            </div>
          </section>

          <section
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "10px 20px 30px",
            }}
          >
            <h2 style={{ marginBottom: "18px" }}>Markalar</h2>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {["Apple", "Samsung", "Redmi", "Dyson", "iPad", "MacBook"].map(
                (brand) => (
                  <div
                    key={brand}
                    style={{
                      background: "white",
                      padding: "12px 18px",
                      borderRadius: "14px",
                      border: "1px solid #e5e5e5",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                    }}
                  >
                    {brand}
                  </div>
                )
              )}
            </div>
          </section>
        </>
      )}

      {/* Products */}
      {page === "products" && (
        <section
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "40px 20px 60px",
          }}
        >
          <h2 style={{ marginBottom: "18px" }}>Məhsullar</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "18px",
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  background: "white",
                  borderRadius: "18px",
                  padding: "18px",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.05)",
                  border: "1px solid #ededed",
                }}
              >
                <div
                  style={{
                    height: "160px",
                    background: "#f1f1f1",
                    borderRadius: "14px",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#888",
                  }}
                >
                  Məhsul şəkli
                </div>

                <h3 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
                  {product.name}
                </h3>
                <p style={{ margin: "0 0 14px 0", color: "#666" }}>
                  {product.price}
                </p>

                <button
                  onClick={addToCart}
                  style={{
                    width: "100%",
                    background: "#111",
                    color: "white",
                    border: "none",
                    padding: "12px",
                    borderRadius: "12px",
                    cursor: "pointer",
                  }}
                >
                  Səbətə əlavə et
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      {page === "contact" && (
        <section
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "40px 20px 60px",
          }}
        >
          <h2 style={{ marginBottom: "18px" }}>Əlaqə</h2>

          <div
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "18px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.05)",
              lineHeight: "1.9",
            }}
          >
            <p>
              <strong>Telefon:</strong> YOUR_PHONE_NUMBER
            </p>
            <p>
              <strong>WhatsApp:</strong> YOUR_WHATSAPP_NUMBER
            </p>
            <p>
              <strong>Ünvan:</strong> YOUR_ADDRESS
            </p>
            <p>
              <strong>İş saatları:</strong> YOUR_WORKING_HOURS
            </p>
            <p>
              <strong>Instagram:</strong> YOUR_INSTAGRAM_LINK
            </p>
            <p>
              <strong>Telegram:</strong> YOUR_TELEGRAM_LINK
            </p>
          </div>
        </section>
      )}

      {/* Cart */}
      {page === "cart" && (
        <section
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "40px 20px 60px",
          }}
        >
          <h2 style={{ marginBottom: "18px" }}>Səbət</h2>

          <div
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "18px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.05)",
            }}
          >
            {cartCount === 0 ? (
              <p style={{ color: "#666" }}>Səbət boşdur.</p>
            ) : (
              <>
                <p style={{ marginBottom: "16px" }}>
                  Səbətdə olan məhsul sayı: <strong>{cartCount}</strong>
                </p>
                <button
                  onClick={() => setCartCount(0)}
                  style={{
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    padding: "12px 18px",
                    borderRadius: "12px",
                    cursor: "pointer",
                  }}
                >
                  Səbəti təmizlə
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer
        style={{
          background: "#111",
          color: "#bbb",
          padding: "28px 20px",
          textAlign: "center",
        }}
      >
        <p style={{ margin: 0 }}>
          © 2025 AlmaCenterBaku — Bütün hüquqlar qorunur.
        </p>
      </footer>
    </div>
  );
}

function navBtn(active) {
  return {
    background: active ? "#111" : "#f1f1f1",
    color: active ? "white" : "#111",
    border: "none",
    padding: "10px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
  };
}
