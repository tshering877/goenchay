import { useNavigate, useParams } from "react-router-dom";

import banner from "../assets/banner.png";
import kira1 from "../assets/kira1.png";
import kira2 from "../assets/kira2.png";
import kira from "../assets/kira.png";
import gho1 from "../assets/gho1.png";
import bag1 from "../assets/bag1.png";
import kera1 from "../assets/kera1.png";

const products = [
  { id: 1, name: "Silk on Silk Kishuthara", price: "$2780", category: "Kira", image: kira1, code: "#K1234", material: "Pure Silk" },
  { id: 2, name: "Silk on Cotton with Butterfly Motifs", price: "$390", category: "Kira", image: kira2, code: "#K1235", material: "Silk on Cotton" },
  { id: 3, name: "Kishuthara Silk Sling Bag", price: "$200", category: "Accessories", image: bag1, code: "#A1234", material: "Silk" },
  { id: 4, name: "Intricate Pattern Kira", price: "$920", category: "Kira", image: kira, code: "#K1236", material: "Cotton Silk" },
  { id: 5, name: "Silk on Silk Hor Gho", price: "$1050", category: "Gho", image: gho1, code: "#G1234", material: "Pure Silk" },
  { id: 6, name: "Traditional Belt", price: "$280", category: "Accessories", image: kera1, code: "#A1235", material: "Handwoven Textile" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h1 style={{ padding: "40px" }}>Product not found</h1>;
  }

  const addToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

    const updatedCart = [...existingCart, product];

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert(`${product.name} added to cart!`);
  };

  return (
    <div style={styles.page}>
      <img src={banner} style={styles.banner} />

      <main style={styles.container}>
        <section style={styles.top}>
          <div style={styles.imageBox}>
            <div style={styles.badge}>NEW</div>
            <img src={product.image} style={styles.mainImg} />
          </div>

          <div style={styles.info}>
            <h1 style={styles.title}>{product.name}</h1>

            <p style={styles.text}>Availability: In Stock</p>
            <p style={styles.text}>Item code: {product.code}</p>
            <p style={styles.text}>Material: {product.material}</p>

            <h2 style={styles.price}>PRICE {product.price}</h2>

            <div style={styles.buttons}>
              <button style={styles.btn} onClick={addToCart}>
                Add to Cart
              </button>

              <button style={styles.btn} onClick={() => navigate(-1)}>
                Back
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    overflowX: "hidden",
  },

  banner: {
    width: "100%",
    height: "70px",
    objectFit: "cover",
    display: "block",
  },

  container: {
    width: "92%",
    maxWidth: "1150px",
    margin: "0 auto",
    padding: "35px 0",
  },

  top: {
    display: "grid",
    gridTemplateColumns: "40% 60%",
    gap: "45px",
    alignItems: "center",
  },

  imageBox: {
    position: "relative",
    width: "100%",
    maxWidth: "400px",
    height: "470px",
  },

  mainImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  badge: {
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "#ff3131",
    color: "white",
    width: "62px",
    height: "90px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    zIndex: 2,
    clipPath: "polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%)",
  },

  info: {
    width: "100%",
  },

  title: {
    fontSize: "42px",
    lineHeight: "50px",
    margin: "0 0 18px",
    fontWeight: 900,
  },

  text: {
    fontSize: "24px",
    margin: "0 0 16px",
  },

  price: {
    fontSize: "40px",
    margin: "38px 0 28px",
    fontWeight: 900,
  },

  buttons: {
    display: "flex",
    gap: "60px",
    flexWrap: "wrap",
  },

  btn: {
    width: "250px",
    height: "60px",
    border: "none",
    borderRadius: "14px",
    backgroundColor: "#806c61",
    color: "black",
    fontSize: "28px",
    fontWeight: 900,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },
};