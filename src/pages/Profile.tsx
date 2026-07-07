import React from "react";
import { useLocation } from "react-router-dom";

import {
  FileText,
  MessageSquare,
  Store,
  History,
  CreditCard,
  Bell,
  LogOut,
  Gift,
  MapPin,
} from "lucide-react";

export default function Profile() {
  const location = useLocation();

  const user = location.state as {
    name?: string;
    email?: string;
  } | null;

  const displayName = user?.name || "Guest";
  const displayEmail = user?.email || "No email provided";

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <MenuItem icon={<FileText />} text="Your orders" active />
        <MenuItem icon={<MessageSquare />} text="Your reviews" />
        <MenuItem icon={<Store />} text="Followed stores" />
        <MenuItem icon={<History />} text="Browsing history" />
        <MenuItem icon={<CreditCard />} text="Your payment methods" />
        <MenuItem icon={<Bell />} text="Notifications" />
        <MenuItem icon={<LogOut />} text="Sign out" />
      </aside>

      <main style={styles.main}>
        <h1 style={styles.title}>My Profile</h1>
        <p style={styles.subtitle}>Manage your personal details</p>

        <section style={styles.topRow}>
          <div style={styles.profileCard}>
            <img src="/images/profile.jpg" style={styles.avatar} />
            <p style={styles.name}>{displayName}</p>
            <p style={styles.phone}>{displayEmail}</p>
          </div>

          <div style={styles.infoCard}>
            <h2 style={styles.cardTitle}>General Information</h2>

            <div style={styles.inputRow}>
              <input style={styles.input} defaultValue={displayName} />
              <input style={styles.input} defaultValue={displayEmail} />
            </div>

            <input
              style={styles.inputSmall}
              defaultValue="Phone - Add your phone number"
            />

            <button style={styles.updateBtn}>UPDATE</button>
          </div>
        </section>

        <section style={styles.pointsCard}>
          <Reward value="$20" label="Credit balance" />
          <Reward value="1149" label="Points" />
          <Reward value="5" label="Coupons" />
          <div style={styles.reward}>
            <Gift size={32} />
            <span>Gift card</span>
          </div>
        </section>

        <section style={styles.addressCard}>
          <h2 style={styles.addressTitle}>My Address</h2>

          <div style={styles.addressRow}>
            <MapPin size={30} />
            <span>5412 Timberwolf Ct, Eielson Afb, Alaska 99702, USA</span>
            <button style={styles.editBtn}>EDIT</button>
          </div>
        </section>
      </main>
    </div>
  );
}

function MenuItem({
  icon,
  text,
  active,
}: {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
}) {
  return (
    <div style={{ ...styles.menuItem, ...(active ? styles.activeMenu : {}) }}>
      <span style={styles.menuIcon}>{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function Reward({ value, label }: { value: string; label: string }) {
  return (
    <div style={styles.reward}>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    display: "grid",
    gridTemplateColumns: "310px 1fr",
    color: "#000",
  },

  sidebar: {
    borderRight: "1px solid white",
    paddingTop: "70px",
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
    padding: "14px 22px",
    fontSize: "22px",
  },

  activeMenu: {
    backgroundColor: "#b8b8b8",
  },

  menuIcon: {
    width: "35px",
    display: "flex",
  },

  main: {
    padding: "22px 32px",
  },

  title: {
    fontSize: "42px",
    margin: "0 0 10px",
    fontWeight: 900,
  },

  subtitle: {
    fontSize: "20px",
    marginBottom: "45px",
  },

  topRow: {
    display: "grid",
    gridTemplateColumns: "260px 1fr",
    gap: "25px",
  },

  profileCard: {
    backgroundColor: "#e3d7c6",
    borderRadius: "20px",
    padding: "35px 20px",
    textAlign: "center",
    boxShadow: "0 3px 4px rgba(0,0,0,0.4)",
  },

  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  name: {
    fontSize: "22px",
    margin: "14px 0 8px",
  },

  phone: {
    fontSize: "18px",
    margin: 0,
  },

  infoCard: {
    backgroundColor: "#e3d7c6",
    borderRadius: "20px",
    padding: "18px 25px",
    boxShadow: "0 3px 4px rgba(0,0,0,0.4)",
  },

  cardTitle: {
    fontSize: "24px",
    margin: "0 0 30px",
    fontWeight: 400,
  },

  inputRow: {
    display: "flex",
    gap: "30px",
    marginBottom: "12px",
  },

  input: {
    flex: 1,
    height: "42px",
    borderRadius: "12px",
    border: "1px solid black",
    backgroundColor: "transparent",
    fontSize: "20px",
    padding: "0 14px",
    fontFamily: "Georgia, serif",
  },

  inputSmall: {
    width: "320px",
    height: "42px",
    borderRadius: "12px",
    border: "1px solid black",
    backgroundColor: "transparent",
    fontSize: "18px",
    padding: "0 14px",
    fontFamily: "Georgia, serif",
  },

  updateBtn: {
    display: "block",
    marginTop: "12px",
    width: "150px",
    height: "42px",
    borderRadius: "12px",
    border: "none",
    backgroundColor: "#aaa",
    fontSize: "20px",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  pointsCard: {
    marginTop: "38px",
    backgroundColor: "#e3d7c6",
    borderRadius: "12px",
    padding: "30px",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    textAlign: "center",
    fontSize: "24px",
    boxShadow: "0 3px 4px rgba(0,0,0,0.4)",
  },

  reward: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  addressCard: {
    marginTop: "35px",
    backgroundColor: "#e3d7c6",
    borderRadius: "12px",
    padding: "16px 25px",
    boxShadow: "0 3px 4px rgba(0,0,0,0.4)",
  },

  addressTitle: {
    fontSize: "28px",
    margin: "0 0 14px",
  },

  addressRow: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    fontSize: "20px",
  },

  editBtn: {
    marginLeft: "auto",
    width: "85px",
    height: "42px",
    border: "none",
    borderRadius: "12px",
    backgroundColor: "#aaa",
    fontSize: "20px",
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },
};