import { useState } from "react";

type PaymentMethod = "paypal" | "card" | "qr";

export default function Payment() {
  const [method, setMethod] = useState<PaymentMethod>("card");

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Payment method</h1>

      <button style={styles.option} onClick={() => setMethod("paypal")}>
        <span style={method === "paypal" ? styles.checked : styles.circle}>
          {method === "paypal" ? "✓" : ""}
        </span>
        <span>PayPal</span>
      </button>

      <button style={styles.option} onClick={() => setMethod("card")}>
        <span style={method === "card" ? styles.checked : styles.circle}>
          {method === "card" ? "✓" : ""}
        </span>
        <span>Credit card</span>
      </button>

      {method === "card" && (
        <div style={styles.cardBox}>
          <div style={styles.cardIcons}>
            <span style={styles.cardIcon}>VISA</span>
            <span style={styles.cardIcon}>MC</span>
            <span style={styles.cardIcon}>AMEX</span>
          </div>

          <div style={styles.formArea}>
            <div style={styles.inputs}>
              <label style={styles.label}>Card Holder Name</label>
              <input style={styles.input} defaultValue=" " />

              <label style={styles.label}>Card Number</label>
              <input style={styles.input} defaultValue=" " />

              <div style={styles.smallRow}>
                <div>
                  <label style={styles.label}>Expiry Date</label>
                  <input style={styles.smallInput} defaultValue=" " />
                </div>

                <div>
                  <label style={styles.label}>CVV Code</label>
                  <input style={styles.smallInput} defaultValue=" " />
                </div>
              </div>

              <button style={styles.submit}>SUBMIT &gt;</button>
            </div>

            <div style={styles.cardPreview}>
              <p>Mastercard</p>
              <p style={styles.cardNumber}></p>
              <p></p>
            </div>
          </div>
        </div>
      )}

      <button style={styles.option} onClick={() => setMethod("qr")}>
        <span style={method === "qr" ? styles.checked : styles.circle}>
          {method === "qr" ? "✓" : ""}
        </span>
        <span>QR Code</span>
      </button>

      {method === "qr" && (
        <div style={styles.qrBox}>
          <div style={styles.fakeQr}>QR</div>
          <p>Scan this QR code to complete payment.</p>
        </div>
      )}

      {method === "paypal" && (
        <div style={styles.paypalBox}>
          <p>You selected PayPal.</p>
          <button style={styles.paypalBtn}>Continue with PayPal</button>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    padding: "10px 35px 20px",
    overflow: "hidden",
  },

  title: {
    textAlign: "center",
    fontSize: "20px",
    margin: "0 0 10px",
    fontWeight: 700,
  },

  option: {
    width: "100%",
    backgroundColor: "#e3d7c6",
    height: "58px",
    display: "flex",
    alignItems: "center",
    gap: "18px",
    padding: "0 22px",
    fontSize: "20px",
    marginBottom: "8px",
    border: "none",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
    textAlign: "left",
  },

  circle: {
    width: "24px",
    height: "24px",
    border: "3px solid #222",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },

  checked: {
    width: "24px",
    height: "24px",
    border: "3px solid #000",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: 900,
  },

  cardBox: {
    backgroundColor: "#e3d7c6",
    padding: "0 20px 18px",
    marginTop: "-8px",
    marginBottom: "8px",
  },

  cardIcons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "8px",
    paddingTop: "10px",
  },

  cardIcon: {
    backgroundColor: "#1266b0",
    color: "white",
    fontSize: "10px",
    padding: "6px 8px",
    borderRadius: "4px",
    fontFamily: "Arial",
  },

  formArea: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "5px",
  },

  inputs: {
    width: "60%",
    paddingLeft: "45px",
  },

  label: {
    display: "block",
    fontSize: "16px",
    marginBottom: "4px",
  },

  input: {
    width: "100%",
    height: "46px",
    border: "none",
    fontSize: "20px",
    padding: "0 18px",
    fontFamily: "Georgia, serif",
    marginBottom: "12px",
  },

  smallRow: {
    display: "flex",
    gap: "45px",
  },

  smallInput: {
    width: "180px",
    height: "46px",
    border: "none",
    fontSize: "18px",
    padding: "0 18px",
    fontFamily: "Georgia, serif",
  },

  submit: {
    marginTop: "14px",
    width: "190px",
    height: "50px",
    border: "none",
    borderRadius: "25px",
    backgroundColor: "#ff5555",
    color: "white",
    fontSize: "24px",
    fontWeight: 700,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  cardPreview: {
    width: "250px",
    height: "145px",
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "18px",
    color: "#777",
    fontFamily: "Arial",
    marginRight: "25px",
    fontSize: "13px",
  },

  cardNumber: {
    marginTop: "30px",
    fontWeight: 700,
    fontSize: "15px",
  },

  qrBox: {
    backgroundColor: "#e3d7c6",
    textAlign: "center",
    padding: "18px",
    fontSize: "18px",
  },

  fakeQr: {
    width: "120px",
    height: "120px",
    backgroundColor: "white",
    border: "3px solid black",
    margin: "0 auto 12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: 900,
  },

  paypalBox: {
    backgroundColor: "#e3d7c6",
    padding: "20px",
    fontSize: "18px",
  },

  paypalBtn: {
    padding: "12px 26px",
    border: "none",
    borderRadius: "20px",
    backgroundColor: "#4b2d22",
    color: "white",
    fontSize: "18px",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },
};