import {
  LucideUser as User,
  LucideShoppingCart as ShoppingCart,
  Globe2,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.links}>
        <Link to="/" style={styles.navLink}>Home</Link>
        <Link to="/catalogue" style={styles.navLink}>Catalogue</Link>
        <Link to="/contact" style={styles.navLink}>Contact</Link>
        <Link to="/about" style={styles.navLink}>About</Link>
      </div>

      <div style={styles.icons}>
        <Link to="/login" style={styles.iconLink}>
          <User size={22} />
        </Link>
        
        <Link to="/cart" style={styles.iconLink}>
          <ShoppingCart size={22} />
        </Link>

        <Link to="/" style={styles.iconLink}>
          <Globe2 size={22} />
        </Link>
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  navbar: {
    height: "68px",
    backgroundColor: "#4b2d22",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    color: "white",
  },

  links: {
    display: "flex",
    gap: "38px",
    fontSize: "18px",
    fontWeight: 700,
  },

  navLink: {
    color: "white",
    textDecoration: "none",
    cursor: "pointer",
  },

  icons: {
    display: "flex",
    gap: "22px",
    alignItems: "center",
  },

  iconLink: {
  color: "white",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  },
};