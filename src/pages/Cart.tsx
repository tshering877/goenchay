import { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

const initialItems = [
  {
    id: 1,
    name: "Silk on Cotton with Butterfly Motifs",
    price: 390,
    quantity: 1,
    image: "/images/kira2.jpg",
  },
  {
    id: 2,
    name: "Kishuthara Silk on Silk Sling Bag",
    price: 200,
    quantity: 2,
    image: "/images/bag1.jpg",
  },
];

export default function Cart() {
  const [items, setItems] = useState(initialItems);

  const increase = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrease = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>MY CART</h1>

      <div style={styles.table}>
        <div style={styles.header}>
          <p>Product</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p></p>
        </div>

        {items.map((item) => (
          <div key={item.id} style={styles.row}>
            <div style={styles.product}>
              <img src={item.image} style={styles.image} />
              <p style={styles.name}>{item.name}</p>
            </div>

            <p style={styles.text}>${item.price}</p>

            <div style={styles.quantity}>
              <button style={styles.qtyBtn} onClick={() => decrease(item.id)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button style={styles.qtyBtn} onClick={() => increase(item.id)}>
                +
              </button>
            </div>

            <p style={styles.text}>${item.price * item.quantity}</p>

            <button style={styles.removeBtn} onClick={() => removeItem(item.id)}>
              <X size={24} />
            </button>
          </div>
        ))}
      </div>

      <div style={styles.summary}>
        <h2 style={styles.summaryTitle}>Order Summary</h2>

        <div style={styles.summaryLine}>
          <span>Subtotal</span>
          <span>${subtotal}</span>
        </div>

        <div style={styles.summaryLine}>
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <p style={styles.coupon}>Add coupon code →</p>

        <div style={styles.totalLine}>
          <b>Total</b>
          <b>${subtotal}</b>
        </div>

        <Link to="/payment" style={styles.checkoutLink}>
          CHECKOUT
        </Link>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    padding: "18px 45px 30px",
    color: "#000",
    boxSizing: "border-box",
  },

  title: {
    textAlign: "center",
    fontSize: "44px",
    margin: "0 0 28px",
    fontWeight: 900,
  },

  table: {
    width: "100%",
  },

  header: {
    display: "grid",
    gridTemplateColumns: "40% 15% 15% 15% 10%",
    alignItems: "center",
    fontSize: "21px",
    fontWeight: 700,
    padding: "0 20px 12px",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "40% 15% 15% 15% 10%",
    alignItems: "center",
    borderBottom: "1px solid #333",
    padding: "8px 20px",
  },

  product: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
  },

  image: {
    width: "90px",
    height: "105px",
    objectFit: "cover",
  },

  name: {
    fontSize: "18px",
    lineHeight: "1.15",
    maxWidth: "230px",
    textAlign: "center",
    margin: 0,
  },

  text: {
    fontSize: "18px",
  },

  quantity: {
    width: "120px",
    height: "36px",
    borderRadius: "25px",
    backgroundColor: "#4b2d22",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    fontSize: "18px",
  },

  qtyBtn: {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "20px",
    cursor: "pointer",
    fontFamily: "Georgia, serif",
  },

  removeBtn: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    border: "2px solid black",
    background: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  },

  summary: {
    width: "520px",
    margin: "28px auto 0",
    backgroundColor: "#f4f4f4",
  },

  summaryTitle: {
    fontSize: "23px",
    padding: "16px 25px",
    borderBottom: "1px solid #999",
    margin: 0,
  },

  summaryLine: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "18px",
    padding: "4px 25px",
  },

  coupon: {
    color: "#24963a",
    fontSize: "17px",
    padding: "0 25px 18px",
    margin: 0,
  },

  totalLine: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "22px",
    padding: "14px 25px",
    borderTop: "1px solid #999",
  },

  checkoutLink: {
    display: "block",
    textAlign: "center",
    backgroundColor: "#239833",
    color: "white",
    textDecoration: "none",
    fontSize: "28px",
    fontWeight: 900,
    padding: "12px 0",
    marginTop: "16px",
  },
};