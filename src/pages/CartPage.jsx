import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
} from "../redux/cartSlice";
import FloatingDecoration from "../components/FloatingDecoration";
import BokehLights from "../components/BokehLights";

function CheckoutModal({ isOpen, onClose, grandTotal, items }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(13,31,15,0.7)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        fontFamily: "'Inter', sans-serif",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          width: "100%",
          maxWidth: "440px",
          padding: "36px 28px",
          textAlign: "center",
          position: "relative",
          boxShadow: "0 24px 80px rgba(0,0,0,0.25)",
        }}
      >
        <button
          onClick={handleClose}
          aria-label="Close checkout"
          style={{
            position: "absolute",
            top: "14px",
            right: "16px",
            border: "none",
            background: "transparent",
            fontSize: "22px",
            cursor: "pointer",
            color: "#6b7280",
          }}
        >
          ×
        </button>

        {submitted ? (
          <>
            <div style={{ fontSize: "52px", marginBottom: "14px" }}>🌸</div>
            <h2 style={{ color: "#0D1F0F", fontWeight: 500 }}>
              Demo Enquiry Submitted!
            </h2>
            <p style={{ color: "#6b7280", lineHeight: 1.7 }}>
              Your demo enquiry has been completed successfully.
            </p>
            <p style={{ color: "#9ca3af", fontSize: "12px" }}>
              No real order or payment has been processed.
            </p>
            <button className="checkout-btn" onClick={handleClose}>
              Continue Shopping
            </button>
          </>
        ) : (
          <>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>💐</div>
            <p style={{
              color: "#C8A882",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}>
              Bloom & Bliss
            </p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              color: "#0D1F0F",
              fontWeight: 400,
              fontSize: "26px",
            }}>
              Review Your Enquiry
            </h2>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Items: {items.length}
            </p>
            <p style={{
              color: "#0D1F0F",
              fontSize: "25px",
              fontWeight: 600,
              margin: "20px 0",
            }}>
              ₹{grandTotal.toFixed(2)}
            </p>
            <p style={{
              color: "#9ca3af",
              fontSize: "12px",
              lineHeight: 1.6,
              marginBottom: "22px",
            }}>
              This is a demonstration checkout. No payment or external data
              submission will take place.
            </p>
            <button
              className="checkout-btn"
              onClick={() => setSubmitted(true)}
            >
              Confirm Demo Enquiry →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);

  const [showCheckout, setShowCheckout] = useState(false);

  const delivery = total > 60 ? 0 : 5.99;
  const grandTotal = total + delivery;

  // Empty cart
  if (items.length === 0) {
    return (
      <div style={{
        minHeight: "80vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        background: "var(--bg-primary)", fontFamily: "'Inter', sans-serif",
        padding: "40px 20px", textAlign: "center",
      }}>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <div style={{ fontSize: "72px", marginBottom: "20px" }}>🌸</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 400, color: "var(--text-primary)", margin: "0 0 12px" }}>
          Your cart is empty
        </h2>
        <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7, maxWidth: "320px", margin: "0 0 32px" }}>
          Explore our beautiful collection and add your favourite blooms.
        </p>
        <button
          onClick={() => navigate("/gallery")}
          style={{
            padding: "14px 36px", borderRadius: "18px", border: "none",
            background: "linear-gradient(to right, #fb7185, #e11d48)",
            color: "#fff", fontFamily: "'Inter', sans-serif",
            fontSize: "13px", fontWeight: 700, letterSpacing: "0.1em",
            textTransform: "uppercase", cursor: "pointer",
            boxShadow: "0 4px 20px rgba(244,63,94,0.3)",
          }}
        >
          Browse Gallery
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "80vh", background: "var(--bg-primary)", fontFamily: "'Inter', sans-serif", position: "relative" }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <FloatingDecoration type="leaf" side="left" top="4%" size={26} opacity={0.1} delay={0.3} duration={14} animation="sway3" color="#d1bca8" />
        <FloatingDecoration type="petal6" side="right" top="3%" size={22} opacity={0.1} delay={1.1} duration={13} animation="sway2" color="#d1bca8" />
        <FloatingDecoration type="petal5" side="left" bottom="10%" size={30} opacity={0.1} delay={0.6} duration={12} animation="sway1" color="#d1bca8" />
        <FloatingDecoration type="petal" side="right" bottom="8%" size={20} opacity={0.1} delay={1.9} duration={15} animation="sway2" color="#d1bca8" />
        <FloatingDecoration type="rose" side="right" top="6%" size={34} opacity={0.08} delay={0} duration={18} animation="bloom" color="#d1bca8" />
        <FloatingDecoration type="lotus" side="left" top="auto" bottom="15%" size={38} opacity={0.06} delay={2} duration={16} animation="drift-bloom" color="#d1bca8" />
      </div>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ zIndex: 0 }}>
        <BokehLights spots={[
          { color: "from-rose-300/10 to-transparent", size: 260, top: "-6%", right: "-4%", anim: "bk-drift1", delay: 0, duration: 30 },
          { color: "from-amber-200/8 to-transparent", size: 220, bottom: "-8%", left: "8%", anim: "bk-drift4", delay: 3, duration: 32 },
          { color: "from-purple-300/6 to-transparent", size: 200, top: "35%", left: "40%", anim: "bk-float", delay: 1, duration: 28 },
        ]} />
      </div>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        grandTotal={grandTotal}
        items={items}
      />

      <style>{`
        .cart-row {
          display: flex; align-items: center; gap: 16px;
          padding: 18px 20px; background: var(--bg-card); border-radius: 18px;
          box-shadow: var(--card-shadow);
          margin-bottom: 12px; transition: all 0.2s;
        }
        .cart-row:hover { box-shadow: 0 4px 20px rgba(214,83,122,0.15); transform: scale(1.01); transition: all 0.2s; }

        /* image + name/category/price block */
        .cart-row-top {
          display: flex; align-items: center; gap: 16px;
          flex: 1; min-width: 0;
        }
        .cart-row-image {
          width: 72px; height: 72px; border-radius: 18px; overflow: hidden;
          flex-shrink: 0;
        }
        .cart-row-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .cart-row-info { flex: 1; min-width: 0; }
        .cart-row-name {
          font-family: 'Playfair Display', serif; font-size: 1rem; font-weight: 400;
          color: var(--text-primary); margin: 0 0 4px;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .cart-row-meta { font-size: 11px; color: var(--text-muted); margin: 0; }

        /* qty controls + line total + remove button */
        .cart-row-controls {
          display: flex; align-items: center; gap: 14px; flex-shrink: 0;
        }
        .qty-group { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .cart-row-total {
          font-family: 'Playfair Display', serif; font-size: 1.05rem; color: var(--text-primary);
          flex-shrink: 0; min-width: 48px; text-align: right;
        }

        .qty-btn {
          width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid var(--border-color);
          background: var(--bg-card); cursor: pointer; font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          color: var(--text-secondary); transition: all 0.15s; flex-shrink: 0;
        }
        .qty-btn:hover { border-color: #f43f5e; color: #f43f5e; background: #fff1f2; transform: scale(1.05); }
        .remove-btn {
          background: none; border: none; cursor: pointer;
          color: var(--text-muted); font-size: 18px; padding: 4px; transition: color 0.15s;
          flex-shrink: 0;
        }
        .remove-btn:hover { color: #f43f5e; transform: scale(1.1); }
        .checkout-btn {
          width: 100%; padding: 15px; border-radius: 18px; border: none;
          background: linear-gradient(to right, #fb7185, #e11d48);
          color: #fff; font-family: 'Inter', sans-serif;
          font-size: 14px; font-weight: 700; letter-spacing: 0.1em;
          text-transform: uppercase; cursor: pointer;
          box-shadow: 0 6px 20px rgba(244,63,94,0.35);
          transition: transform 0.2s, box-shadow 0.2s; margin-bottom: 12px;
        }
        .checkout-btn:hover { transform: translateY(-1px) scale(1.03); box-shadow: 0 14px 36px rgba(244,63,94,0.45); }
        .continue-btn {
          width: 100%; padding: 13px; border-radius: 18px;
          border: 1.5px solid var(--border-color); background: var(--bg-card);
          color: var(--text-secondary); font-family: 'Inter', sans-serif;
          font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s;
        }
        .continue-btn:hover { border-color: #f43f5e; color: #f43f5e; transform: scale(1.03); }
        @media (min-width: 768px) {
          .cart-layout { display: grid; grid-template-columns: 1fr 360px; gap: 24px; }
        }

        /* ── Tablet ── keep horizontal row but tighten spacing */
        @media (max-width: 900px) {
          .cart-row { padding: 16px; gap: 14px; }
          .cart-row-image { width: 64px; height: 64px; }
        }

        /* ── Mobile ── stack image+info on top, controls in a row below */
        @media (max-width: 560px) {
          .cart-row {
            flex-direction: column;
            align-items: stretch;
            padding: 14px;
            gap: 12px;
          }
          .cart-row-top {
            width: 100%;
          }
          .cart-row-image { width: 56px; height: 56px; }
          .cart-row-name { font-size: 0.92rem; }
          .cart-row-meta { font-size: 10px; }
          .cart-row-controls {
            width: 100%;
            justify-content: space-between;
            padding-top: 10px;
            border-top: 1px solid #f3f4f6;
          }
          .cart-row-total { font-size: 1rem; min-width: 0; }
        }
      `}</style>

      {/* Page header */}
      <div style={{ background: "var(--color-primary, #0D1F0F)", padding: "48px 24px 40px", textAlign: "center", marginBottom: "32px" }}>
        <p style={{ fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C8A882", margin: "0 0 12px" }}>
          Your Selection
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 400, color: "#F7F0E8", margin: "0 0 8px" }}>
          Shopping Cart
        </h1>
        <p style={{ fontSize: "13px", color: "rgba(247,240,232,0.45)" }}>
          {count} item{count !== 1 ? "s" : ""} in your cart
        </p>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px 60px" }}>
        <div className="cart-layout">

          {/* Left: items */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 400, color: "var(--text-primary)" }}>
                Your Blooms
              </h2>
              <button
                onClick={() => dispatch(clearCart())}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontSize: "12px", color: "var(--text-muted)", letterSpacing: "0.06em",
                  textTransform: "uppercase", transition: "color 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "#f43f5e"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
              >
                Clear all
              </button>
            </div>

            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, x: -20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="cart-row"
                >
                  <div className="cart-row-top">
                    <div className="cart-row-image" style={{ background: item.bg }}>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-row-info">
                      <div style={{ fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: item.color, marginBottom: "2px" }}>
                        {item.category}
                      </div>
                      <h3 className="cart-row-name">
                        {item.name}
                      </h3>
                      <p className="cart-row-meta">
                        {item.season} · ₹{item.price} each
                      </p>
                    </div>
                  </div>

                  <div className="cart-row-controls">
                    <div className="qty-group">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="qty-btn"
                        onClick={() => dispatch(decrementQty(item.id))}
                      >−</motion.button>
                      <motion.span
                        key={item.quantity}
                        initial={{ scale: 1.3, opacity: 0.5 }}
                        animate={{ scale: 1, opacity: 1 }}
                        style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", minWidth: "20px", textAlign: "center" }}
                      >
                        {item.quantity}
                      </motion.span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="qty-btn"
                        onClick={() => dispatch(incrementQty(item.id))}
                      >+</motion.button>
                    </div>
                    <motion.div
                      key={`${item.id}-${item.quantity}`}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      className="cart-row-total"
                    >
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </motion.div>
                    <motion.button
                      whileHover={{ scale: 1.2, color: "#f43f5e" }}
                      className="remove-btn"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      aria-label="Remove"
                    >✕</motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button className="continue-btn" onClick={() => navigate("/gallery")} style={{ marginTop: "8px" }}>
              ← Continue Shopping
            </button>
          </div>

          {/* Right: order summary */}
          <div>
            <div style={{
              background: "var(--bg-card)", borderRadius: "18px",
              boxShadow: "var(--card-shadow)", overflow: "hidden",
              position: "sticky", top: "100px",
            }}>
              <div style={{ background: "#0D1F0F", padding: "20px 24px" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 400, color: "#F7F0E8", margin: 0 }}>
                  Order Summary
                </h3>
              </div>

                <div style={{ padding: "20px 24px" }}>
                {items.map((item) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "13px" }}>
                    <span style={{ color: "var(--text-secondary)" }}>
                      {item.name} <span style={{ color: "var(--text-muted)" }}>×{item.quantity}</span>
                    </span>
                    <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <div style={{ height: "1px", background: "var(--border-color)", margin: "16px 0" }} />

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                  <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>₹{total.toFixed(2)}</span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Delivery</span>
                  <span style={{ color: delivery === 0 ? "#16a34a" : "var(--text-primary)", fontWeight: 500 }}>
                    {delivery === 0 ? "FREE" : `₹${delivery.toFixed(2)}`}
                  </span>
                </div>

                {delivery > 0 && (
                  <div style={{
                    background: "#fef9c3", border: "1px solid #fde047",
                    borderRadius: "18px", padding: "8px 12px",
                    fontSize: "11px", color: "#854d0e", marginBottom: "12px", lineHeight: 1.5,
                  }}>
                    Add ₹{(60 - total).toFixed(2)} more for FREE delivery 🚚
                  </div>
                )}

                {delivery === 0 && (
                  <div style={{
                    background: "#f0fdf4", border: "1px solid #bbf7d0",
                    borderRadius: "18px", padding: "8px 12px",
                    fontSize: "11px", color: "#166534", marginBottom: "12px",
                  }}>
                    ✓ You qualify for free delivery!
                  </div>
                )}

                <div style={{ height: "1px", background: "var(--border-color)", margin: "12px 0 16px" }} />

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "var(--text-primary)" }}>Total</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "var(--text-primary)", fontWeight: 400 }}>
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="checkout-btn"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceed to Checkout →
                </motion.button>

                <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap", marginTop: "12px" }}>
                  {["🔒 Secure", "🌿 Fresh", "🚚 Fast"].map((b) => (
                    <span key={b} style={{ fontSize: "10px", color: "#9ca3af" }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}