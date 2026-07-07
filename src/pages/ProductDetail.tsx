import { useNavigate } from "react-router-dom";

import banner from "../assets/banner.png";
import productImg from "../assets/kira1.png";
import like1 from "../assets/kira2.png";
import like2 from "../assets/kira.png";

export default function ProductDetail() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <img src={banner} style={styles.banner} />

      <main style={styles.container}>
        <section style={styles.top}>
          <div style={styles.imageBox}>
            <div style={styles.badge}>NEW</div>
            <img src={productImg} style={styles.mainImg} />
          </div>

          <div style={styles.info}>
            <h1 style={styles.title}>
              Silk on Silk Kishuthara <br /> with rich motifs
            </h1>

            <p style={styles.text}>Availability: In Stock</p>
            <p style={styles.text}>Item code: #K1234</p>
            <p style={styles.text}>Material: Pure Silk</p>

            <h2 style={styles.price}>PRICE 2,780$</h2>

            <div style={styles.buttons}>
              <button style={styles.btn}>Add to Cart</button>
              <button style={styles.btn} onClick={() => navigate("/catalogue")}>
                Back
              </button>
            </div>
          </div>
        </section>

        <section style={styles.likeSection}>
          <h2 style={styles.likeTitle}>You May Also Like...</h2>

          <div style={styles.likeGrid}>
            <div style={styles.likeCard}>
              <img src={like1} style={styles.likeImg} />
              <h3 style={styles.likeName}>
                Exquisite Black Silk on <br /> Cotton Kira
              </h3>
            </div>

            <div style={styles.likeCard}>
              <img src={like2} style={styles.likeImg} />
              <h3 style={styles.likeName}>
                Stunning Navy & brick Silk on <br /> Cotton Half Kira
              </h3>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    color: "#111",
  },

  banner: {
    width: "100%",
    height: "70px",
    objectFit: "cover",
    display: "block",
  },

  container: {
    padding: "40px 50px 60px",
  },

  top: {
    display: "grid",
    gridTemplateColumns: "420px 1fr",
    gap: "70px",
    alignItems: "start",
  },

  imageBox: {
    position: "relative",
    width: "400px",
    height: "500px",
  },

  mainImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  badge: {
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "#ff3131",
    color: "white",
    width: "66px",
    height: "95px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    zIndex: 2,
    clipPath: "polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%)",
  },

  info: {
    paddingTop: "5px",
  },

  title: {
    fontSize: "44px",
    lineHeight: "54px",
    margin: "0 0 12px",
    fontWeight: 900,
  },

  text: {
    fontSize: "25px",
    margin: "0 0 18px",
  },

  price: {
    fontSize: "42px",
    margin: "45px 0 28px",
    fontWeight: 900,
  },

  buttons: {
    display: "flex",
    justifyContent: "space-between",
    gap: "60px",
    maxWidth: "650px",
  },

  btn: {
    width: "270px",
    height: "65px",
    border: "none",
    borderRadius: "14px",
    backgroundColor: "#806c61",
    color: "black",
    fontSize: "30px",
    fontWeight: 900,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  likeSection: {
    marginTop: "42px",
    marginLeft: "460px",
  },

  likeTitle: {
    fontSize: "28px",
    marginBottom: "25px",
  },

  likeGrid: {
    display: "flex",
    gap: "150px",
  },

  likeCard: {
    width: "300px",
  },

  likeImg: {
    width: "300px",
    height: "360px",
    objectFit: "cover",
  },

  likeName: {
    fontSize: "22px",
    lineHeight: "26px",
    marginTop: "15px",
    fontWeight: 900,
  },
};