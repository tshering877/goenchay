const cartItems = [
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
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.page}>
      <div style={styles.message}>
        <h2 style={styles.heading}>Your order has been confirmed!</h2>
        <p>
          Thank you for shopping with us—we truly appreciate your support!
          <br />
          We’ll keep you updated as your package makes its way to you.
          <br />
          At any time, you can check your order status or retrieve your tracking
          details.
          <br />
          We hope to see you again soon!
        </p>
      </div>

      <div style={styles.details}>
        <div>
          <p>Order Date: 7 April, 2025</p>
          <p>ORDER NUMBER: REX086545787654</p>
          <p>TRACKING NUMBER: BHU2345654566</p>
        </div>

        <p>Estimated Delivery Date: 14 April, 2025</p>
      </div>

      <div style={styles.items}>
        {cartItems.map((item) => (
          <div key={item.id} style={styles.item}>
            <img src={item.image} style={styles.itemImg} />

            <div>
              <h3 style={styles.itemName}>{item.name}</h3>
              <p>Price: ${item.price}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.subtotal}>
        <span>Subtotal</span>
        <span>${subtotal}</span>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    padding: "25px 75px",
  },

  message: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: 700,
    lineHeight: "1.25",
  },

  heading: {
    margin: 0,
    fontSize: "30px",
  },

  details: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "24px",
    marginTop: "25px",
  },

  items: {
    marginTop: "15px",
  },

  item: {
    display: "flex",
    gap: "25px",
    borderBottom: "1px solid #333",
    padding: "18px 10px",
    alignItems: "center",
  },

  itemImg: {
    width: "120px",
    height: "130px",
    objectFit: "cover",
  },

  itemName: {
    fontSize: "22px",
    margin: "0 0 25px",
    fontWeight: 400,
  },

  subtotal: {
    display: "flex",
    gap: "80px",
    fontSize: "24px",
    padding: "18px 35px",
  },
};