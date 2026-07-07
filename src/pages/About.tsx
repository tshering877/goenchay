import logo from "../assets/logo.png";
import weaving from "../assets/weaving.png";

const img = {
  logo: logo,
  weaving: weaving,
};

export default function About() {
  return (
    <div style={styles.page}>
      <section style={styles.aboutSection}>
        <div>
          <h1 style={styles.title}>ABOUT US</h1>

          <p style={styles.paragraph}>
            At <b>GOENCHAY</b>, our identity is deeply inspired by Bhutan’s
            cherished tradition of weaving — a craft rooted in culture,
            spirituality, and connection. In Bhutan, weaving is more than a
            skill; it’s a way of life that brings balance, peace, and purpose to
            the weaver’s heart.
          </p>

          <p style={styles.paragraph}>
            Our logo proudly carries the message <b>“Woven with Love”</b>,
            reflecting the care, time, and soul poured into every piece we
            create. Each garment is handcrafted by talented Bhutanese women
            using traditional methods passed down through generations.
          </p>

          <img src={img.weaving} alt="Traditional weaving" style={styles.weavingImg} />
        </div>

        <div style={styles.rightArea}>
          <img src={img.logo} alt="Goenchay logo" style={styles.logo} />

          <p style={styles.paragraphRight}>
            Our collections showcase a wide variety of vibrant patterns,
            intricate motifs, and graceful styles — each with a unique cultural
            story to tell. Inspired by traditional garments such as the Kira
            and the Gho, our designs blend heritage with contemporary
            expression.
          </p>

          <p style={styles.closing}>
            When you wear <b>GOENCHAY</b>, you're wearing tradition,
            craftsmanship, and a piece of Bhutan <br />
            <i>— truly Woven with Love.</i>
          </p>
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
    color: "#000",
    padding: "20px 30px",
    boxSizing: "border-box",
    overflow: "hidden",
  },

  aboutSection: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "30px",
    alignItems: "start",
  },

  title: {
    fontSize: "34px",
    margin: "0 0 16px",
    fontWeight: 900,
  },

  paragraph: {
    fontSize: "17px",
    lineHeight: "1.45",
    fontWeight: 600,
    margin: "0 0 18px",
  },

  weavingImg: {
    width: "650px",
    height: "270px",
    objectFit: "cover",
    borderRadius: "6px",
  },

  rightArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  logo: {
    width: "220px",
    height: "220px",
    objectFit: "contain",
    marginBottom: "20px",
  },

  paragraphRight: {
    fontSize: "17px",
    lineHeight: "1.45",
    fontWeight: 600,
    margin: "0 0 20px",
    textAlign: "justify",
  },

  closing: {
    fontSize: "18px",
    lineHeight: "1.4",
    fontWeight: 700,
    margin: 0,
    textAlign: "center",
    paddingLeft: "0",
  },
};