import { ArrowRightCircle } from "lucide-react";
import { Link } from "react-router-dom";

import hero from "../assets/hero.png";
import hors from "../assets/hors.png";
import ghos from "../assets/ghos.png";
import kira from "../assets/kira.png";
import accessories from "../assets/accessories.png";

const img = {
  hero,
  hors,
  ghos,
  kira,
  accessories,
};

function Home() {
  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <img src={img.hero} style={styles.heroImg} />
      </section>

      <main style={styles.content}>
        <Link to="/catalogue" style={styles.buttonLink}>
          <button style={styles.topButton}>View All Collections →</button>
        </Link>

        <section style={styles.grid}>
          <CollectionCard title="Goenchay Hors" image={img.hors} style={styles.cardWide} />
          <CollectionCard title="Goenchay Intricated Ghos" image={img.ghos} style={styles.cardTall} />
          <CollectionCard title="Goenchay Intricated KiraSets" image={img.kira} style={styles.cardLarge} />
          <CollectionCard title="Goenchay Accessories" image={img.accessories} style={styles.cardSmall} />
        </section>
      </main>

      <section style={styles.shopSection}>
        <h1 style={styles.shopTitle}>SHOP NOW</h1>

        <Link to="/catalogue" style={styles.buttonLink}>
          <button style={styles.bottomButton}>View All Collections →</button>
        </Link>
      </section>
    </div>
  );
}

type CardProps = {
  title: string;
  image: string;
  style?: React.CSSProperties;
};

function CollectionCard({ title, image, style }: CardProps) {
  return (
    <div style={{ ...styles.card, ...style }}>
      <img src={image} style={styles.cardImg} />

      <div style={styles.label}>
        <h2 style={styles.labelTitle}>{title}</h2>

        <Link to="/catalogue" style={styles.viewAll}>
          <ArrowRightCircle size={20} />
          <span>View all</span>
        </Link>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: 0,
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#e9e2d6",
    fontFamily: "Georgia, serif",
    color: "#111",
    overflowX: "hidden",
  },

  hero: {
    width: "100%",
    height: "78vh",
    maxHeight: "650px",
    minHeight: "420px",
    overflow: "hidden",
    boxSizing: "border-box",
  },

  heroImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  content: {
    width: "86%",
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "32px 0 20px",
  },

  buttonLink: {
    textDecoration: "none",
    display: "block",
    width: "fit-content",
    margin: "0 auto 28px",
  },

  topButton: {
    padding: "12px 32px",
    fontSize: "18px",
    fontWeight: 700,
    border: "3px solid black",
    backgroundColor: "#eee",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "24px",
    alignItems: "start",
  },

  card: {
    position: "relative",
    overflow: "hidden",
    width: "100%",
  },

  cardImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  cardWide: {
    height: "340px",
  },

  cardTall: {
    height: "600px",
  },

  cardLarge: {
    height: "500px",
  },

  cardSmall: {
    height: "300px",
  },

  label: {
    position: "absolute",
    right: "14px",
    bottom: "16px",
    backgroundColor: "rgba(240, 240, 240, 0.82)",
    padding: "10px 14px",
    minWidth: "210px",
  },

  labelTitle: {
    fontSize: "22px",
    lineHeight: "25px",
    margin: 0,
    fontWeight: 800,
  },

  viewAll: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    justifyContent: "flex-end",
    fontSize: "15px",
    marginTop: "5px",
    color: "#111",
    textDecoration: "none",
  },

  shopSection: {
    backgroundColor: "#aaa097",
    textAlign: "center",
    padding: "8px 0 28px",
  },

  shopTitle: {
    fontSize: "46px",
    letterSpacing: "4px",
    margin: "0 0 12px",
    fontWeight: 900,
  },

  bottomButton: {
    padding: "12px 32px",
    fontSize: "18px",
    fontWeight: 700,
    border: "3px solid black",
    backgroundColor: "#eee",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },
};

export default Home;