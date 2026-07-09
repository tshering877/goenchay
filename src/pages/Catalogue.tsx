import { useState } from "react";
import { Link } from "react-router-dom";

import banner from "../assets/banner.png";
import kira1 from "../assets/kira1.png";
import kira2 from "../assets/kira2.png";
import kira from "../assets/kira.png";
import gho1 from "../assets/gho1.png";
import bag1 from "../assets/bag1.png";
import kera1 from "../assets/kera1.png";

const BANNER_URL = banner;


type Product = {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
};


const allProducts: Product[] = [
  {
    id: 1,
    name: "Silk on Silk Kishuthara",
    price: "$2780",
    category: "Kira",
    image: kira1,
  },
  {
    id: 2,
    name: "Silk on Cotton with Butterfly Motifs",
    price: "$390",
    category: "Kira",
    image: kira2,
  },
  {
    id: 3,
    name: "Kishuthara Silk Sling Bag",
    price: "$200",
    category: "Accessories",
    image: bag1,
  },
  {
    id: 4,
    name: "Intricate Pattern Kira",
    price: "$920",
    category: "Kira",
    image: kira,
  },
  {
    id: 5,
    name: "Silk on Silk Hor Gho",
    price: "$1050",
    category: "Gho",
    image: gho1,
  },
  {
    id: 6,
    name: "Traditional Belt",
    price: "$280",
    category: "Accessories",
    image: kera1,
  },
];
export default function Catalogue() {
  const [category, setCategory] = useState("All");

  const products =
    category === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === category);

  return (
    <div style={styles.page}>
      <div style={styles.banner}>
        <img src={BANNER_URL} alt="Textile patterns" style={styles.bannerImg} />
      </div>

      <div style={styles.container}>
        <aside style={styles.sidebar}>
          <div style={styles.sidebarTitle}>SEARCH BY</div>
          <div style={styles.filterTitle}>ALL CATEGORIES & COLLECTIONS</div>

          <div style={styles.categoryBox}>
            <p style={styles.categoryHeading}>CATEGORIES</p>

            {["All", "Accessories", "Kira", "Gho"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                style={{
                  ...styles.categoryButton,
                  ...(category === item ? styles.activeCategory : {}),
                }}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </aside>

        <main style={styles.gridArea}>
          <div style={styles.productGrid}>
            {products.map((product) => (
              <Link 
                key={product.id}
                to={`/product/${product.id}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
          
                <div style={styles.card}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={styles.productImg}
                  />
                  <h2 style={styles.productName}>{product.name}</h2>

                  <p style={styles.price}>{product.price}</p>
                </div>
              </Link>
           ))}
        </div>
        </main>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
  },

  banner: {
    width: "100%",
    height: "70px",
    overflow: "hidden",
  },

  bannerImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  container: {
    display: "flex",
    gap: "42px",
    padding: "38px 35px",
  },

  sidebar: {
    width: "260px",
    flexShrink: 0,
  },

  sidebarTitle: {
    backgroundColor: "#c79d67",
    color: "white",
    fontSize: "22px",
    fontWeight: 700,
    padding: "13px",
    marginBottom: "20px",
  },

  filterTitle: {
    backgroundColor: "#c79d67",
    color: "white",
    fontSize: "15px",
    fontWeight: 700,
    padding: "13px",
  },

  categoryBox: {
    border: "2px solid #ddd",
    padding: "18px",
  },

  categoryHeading: {
    textAlign: "center",
    fontSize: "17px",
    marginBottom: "16px",
  },

  categoryButton: {
    display: "block",
    width: "100%",
    background: "transparent",
    border: "none",
    textAlign: "left",
    fontSize: "16px",
    padding: "8px 0",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  activeCategory: {
    color: "#9b642e",
    fontWeight: 700,
  },

  gridArea: {
    flex: 1,
  },

  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "32px",
  },

  card: {
    textAlign: "center",
  },

  productImg: {
    width: "165px",
    height: "165px",
    objectFit: "cover",
  },

  productName: {
    fontSize: "17px",
    lineHeight: "21px",
    margin: "10px 0 5px",
  },

  price: {
    fontSize: "24px",
    fontWeight: 700,
    margin: 0,
  },
};