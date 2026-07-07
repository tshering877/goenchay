import { Mail, Phone, Building2, Clock} from "lucide-react";

export default function Contact() {
  return (
    <div style={styles.page}>
      <div style={styles.rightStrip}></div>

      <section style={styles.contactWrap}>
        <div style={styles.formSide}>
          <h2 style={styles.title}>Contact Us</h2>

          <p style={styles.subtitle}>
            Feel free to contact us any time. We will get back to you as soon as we can!
          </p>

          <form style={styles.form}>
            <input style={styles.input} placeholder="Name" />
            <input style={styles.input} placeholder="Email" />
            <input style={styles.input} placeholder="Message" />

            <button type="button" style={styles.sendBtn}>
              SEND
            </button>
          </form>
        </div>

        <div style={styles.infoCard}>
          <div style={styles.square}></div>
          <h2 style={styles.infoTitle}>Info</h2>

          <div style={styles.infoList}>
            <div style={styles.infoRow}>
              <Mail size={42} />
              <span>goenchay2025@gmail.com</span>
            </div>

            <div style={styles.infoRow}>
              <Phone size={42} />
              <span>+975 17263489 / +975 77268324</span>
            </div>

            <div style={styles.infoRow}>
              <Building2 size={42} />
              <span>Chubachu, Thimphu, Bhutan</span>
            </div>

            <div style={styles.infoRow}>
              <Clock size={42} />
              <span>10:00-20:00 BST</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    position: "relative",
    overflow: "hidden",
  },

  rightStrip: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "120px",
    height: "100%",
    backgroundColor: "#ad927f",
  },

  contactWrap: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "52% 48%",
    minHeight: "calc(100vh - 68px)",
    alignItems: "center",
  },

  formSide: {
    paddingLeft: "55px",
    paddingRight: "35px",
  },

  title: {
    fontSize: "34px",
    margin: "0 0 15px",
    fontWeight: 700,
  },

  subtitle: {
    fontSize: "17px",
    lineHeight: "1.35",
    fontWeight: 700,
    maxWidth: "520px",
    marginBottom: "35px",
  },

  form: {
    maxWidth: "560px",
  },

  input: {
    width: "100%",
    border: "none",
    borderBottom: "1.5px solid #444",
    background: "transparent",
    padding: "14px 6px",
    marginBottom: "28px",
    fontSize: "17px",
    fontFamily: "Georgia, serif",
    outline: "none",
  },

  sendBtn: {
    width: "100%",
    height: "55px",
    border: "none",
    backgroundColor: "#5a392f",
    color: "white",
    fontSize: "28px",
    fontWeight: 700,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
    marginTop: "6px",
  },

  infoCard: {
    position: "relative",
    backgroundColor: "#5a392f",
    color: "white",
    minHeight: "430px",
    padding: "28px 35px",
    boxSizing: "border-box",
  },

  square: {
    position: "absolute",
    width: "45px",
    height: "45px",
    backgroundColor: "#ad927f",
    top: "-22px",
    left: "-22px",
  },

  socialIcons: {
    position: "absolute",
    top: "24px",
    right: "28px",
    display: "flex",
    gap: "20px",
    alignItems: "center",
    color: "black",
  },

  tiktok: {
    fontSize: "32px",
    fontWeight: 900,
    lineHeight: 1,
  },

  infoTitle: {
    fontSize: "30px",
    margin: "0 0 40px",
    fontWeight: 700,
  },

  infoList: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    fontSize: "17px",
    fontWeight: 700,
  },

  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
};