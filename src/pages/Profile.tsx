import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  User,
  FileText,
  MessageSquare,
  Store,
  History,
  CreditCard,
  Bell,
  LogOut,
  Gift,
} from "lucide-react";

type UserInfo = {
  name: string;
  email: string;
  phone: string;
};

type Order = {
  id: string;
  product: string;
  date: string;
  total: string;
  status: string;
};

export default function Profile() {
  const location = useLocation();
  const navigate = useNavigate();

  const loginUser = location.state as {
    name?: string;
    email?: string;
  } | null;

  const [activeSection, setActiveSection] = useState<"profile" | "orders">(
    "profile"
  );

  const [userInfo, setUserInfo] = useState<UserInfo>(() => {
    const savedUser = localStorage.getItem("profileUser");

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return {
      name: loginUser?.name || "Guest",
      email: loginUser?.email || "No email provided",
      phone: "",
    };
  });

  const [profileImage, setProfileImage] = useState<string>(() => {
    return localStorage.getItem("profileImage") || "";
  });

  const [address, setAddress] = useState<string>(() => {
    return localStorage.getItem("userAddress") || "";
  });

  const [orders] = useState<Order[]>(() => {
    const savedOrders = localStorage.getItem("orderHistory");

    if (savedOrders) {
      return JSON.parse(savedOrders);
    }

    return [];
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setUserInfo({
      ...userInfo,
      [e.target.name]: e.target.value,
    });
  }

  function handleUpdate() {
    localStorage.setItem("profileUser", JSON.stringify(userInfo));
    alert("Profile updated successfully!");
  }

  function handleAddressSave() {
    localStorage.setItem("userAddress", address);
    alert("Address saved successfully!");
  }

  function handleProfilePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const imageData = reader.result as string;
      setProfileImage(imageData);
      localStorage.setItem("profileImage", imageData);
    };

    reader.readAsDataURL(file);
  }

  function handleRemovePhoto() {
    setProfileImage("");
    localStorage.removeItem("profileImage");
  }

  function handleSignOut() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <MenuItem
          icon={<User size={18} />}
          text="My profile"
          active={activeSection === "profile"}
          onClick={() => setActiveSection("profile")}
        />

        <MenuItem
          icon={<FileText size={18} />}
          text="Your orders"
          active={activeSection === "orders"}
          onClick={() => setActiveSection("orders")}
        />

        <MenuItem icon={<MessageSquare size={18} />} text="Your reviews" />
        <MenuItem icon={<Store size={18} />} text="Followed stores" />
        <MenuItem icon={<History size={18} />} text="Browsing history" />
        <MenuItem icon={<CreditCard size={18} />} text="Payment methods" />
        <MenuItem icon={<Bell size={18} />} text="Notifications" />

        <MenuItem
          icon={<LogOut size={18} />}
          text="Sign out"
          onClick={handleSignOut}
        />
      </aside>

      <main style={styles.main}>
        <h1 style={styles.title}>
          {activeSection === "profile" ? "My Profile" : "Order History"}
        </h1>

        <p style={styles.subtitle}>
          {activeSection === "profile"
            ? "Manage your personal details"
            : "View your previous orders"}
        </p>

        {activeSection === "profile" && (
          <>
            <section style={styles.topRow}>
              <div style={styles.profileCard}>
                <div style={styles.avatarBox}>
                  {profileImage ? (
                    <img src={profileImage} style={styles.avatar} />
                  ) : (
                    <label style={styles.avatarPlaceholder}>
                      Add Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePhotoChange}
                        style={{ display: "none" }}
                      />
                    </label>
                  )}
                </div>

                {profileImage && (
                  <div style={styles.photoActions}>
                    <label style={styles.changePhotoBtn}>
                      Change
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePhotoChange}
                        style={{ display: "none" }}
                      />
                    </label>

                    <button style={styles.removePhotoBtn} onClick={handleRemovePhoto}>
                      Remove
                    </button>
                  </div>
                )}

                <p style={styles.name}>{userInfo.name}</p>
                <p style={styles.email}>{userInfo.email}</p>
                <p style={styles.phone}>{userInfo.phone || "No phone number"}</p>
              </div>

              <div style={styles.infoCard}>
                <h2 style={styles.cardTitle}>General Information</h2>

                <div style={styles.inputRow}>
                  <input
                    name="name"
                    style={styles.input}
                    value={userInfo.name}
                    onChange={handleChange}
                    placeholder="Name"
                  />

                  <input
                    name="email"
                    style={styles.input}
                    value={userInfo.email}
                    onChange={handleChange}
                    placeholder="Email"
                  />
                </div>

                <input
                  name="phone"
                  style={styles.inputSmall}
                  value={userInfo.phone}
                  onChange={handleChange}
                  placeholder="Phone - Add your phone number"
                />

                <button style={styles.updateBtn} onClick={handleUpdate}>
                  UPDATE
                </button>
              </div>
            </section>

            <section style={styles.pointsCard}>
              <Reward value="$20" label="Credit balance" />
              <Reward value="1149" label="Points" />
              <Reward value="5" label="Coupons" />

              <div style={styles.reward}>
                <Gift size={22} />
                <span>Gift card</span>
              </div>
            </section>

            <section style={styles.addressCard}>
              <h2 style={styles.sectionTitle}>My Address</h2>

              <textarea
                style={styles.addressInput}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Add your delivery address"
              />

              <button style={styles.saveAddressBtn} onClick={handleAddressSave}>
                SAVE ADDRESS
              </button>
            </section>
          </>
        )}

        {activeSection === "orders" && (
          <section style={styles.orderCard}>
            {orders.length > 0 ? (
              <div style={styles.orderList}>
                <div style={styles.orderHeader}>
                  <span>Product</span>
                  <span>Date</span>
                  <span>Total</span>
                  <span>Status</span>
                </div>

                {orders.map((order) => (
                  <div key={order.id} style={styles.orderItem}>
                    <span>{order.product}</span>
                    <span>{order.date}</span>
                    <span>{order.total}</span>
                    <span>{order.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={styles.noOrder}>No order history yet.</p>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

function MenuItem({
  icon,
  text,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      style={{ ...styles.menuItem, ...(active ? styles.activeMenu : {}) }}
    >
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
    height: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    fontFamily: "Georgia, serif",
    display: "grid",
    gridTemplateColumns: "210px 1fr",
    overflow: "hidden",
  },

  sidebar: {
    borderRight: "1px solid white",
    paddingTop: "18px",
  },

  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "9px 18px",
    fontSize: "15px",
    cursor: "pointer",
  },

  activeMenu: {
    backgroundColor: "#b8b8b8",
  },

  menuIcon: {
    width: "22px",
    display: "flex",
  },

  main: {
    padding: "16px 22px",
    overflowY: "auto",
  },

  title: {
    fontSize: "28px",
    margin: 0,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: "14px",
    margin: "4px 0 18px",
  },

  topRow: {
    display: "grid",
    gridTemplateColumns: "190px 1fr",
    gap: "18px",
  },

  profileCard: {
    backgroundColor: "#e3d7c6",
    borderRadius: "14px",
    padding: "14px",
    textAlign: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,.3)",
  },

  avatarBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "8px",
  },

  avatarPlaceholder: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    border: "1px dashed #555",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    cursor: "pointer",
    backgroundColor: "#eee7dc",
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  photoActions: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "8px",
  },

  changePhotoBtn: {
    fontSize: "11px",
    cursor: "pointer",
    textDecoration: "underline",
  },

  removePhotoBtn: {
    border: "none",
    background: "transparent",
    fontSize: "11px",
    cursor: "pointer",
    color: "red",
    fontFamily: "Georgia, serif",
  },

  name: {
    fontSize: "13px",
    fontWeight: "bold",
    margin: "8px 0 4px",
  },

  email: {
    fontSize: "12px",
    margin: "2px 0",
    wordBreak: "break-word",
  },

  phone: {
    fontSize: "12px",
    margin: "2px 0",
  },

  infoCard: {
    backgroundColor: "#e3d7c6",
    borderRadius: "14px",
    padding: "18px",
    boxShadow: "0 2px 4px rgba(0,0,0,.3)",
  },

  cardTitle: {
    fontSize: "18px",
    margin: "0 0 18px",
  },

  inputRow: {
    display: "flex",
    gap: "14px",
    marginBottom: "10px",
  },

  input: {
    flex: 1,
    height: "34px",
    borderRadius: "8px",
    border: "1px solid black",
    background: "transparent",
    padding: "0 10px",
    fontSize: "14px",
    fontFamily: "Georgia, serif",
  },

  inputSmall: {
    width: "280px",
    height: "34px",
    borderRadius: "8px",
    border: "1px solid black",
    background: "transparent",
    padding: "0 10px",
    fontSize: "14px",
    fontFamily: "Georgia, serif",
  },

  updateBtn: {
    marginTop: "10px",
    width: "110px",
    height: "34px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#999",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "Georgia, serif",
  },

  pointsCard: {
    marginTop: "18px",
    backgroundColor: "#e3d7c6",
    borderRadius: "12px",
    padding: "18px",
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    textAlign: "center",
    fontSize: "15px",
    boxShadow: "0 2px 4px rgba(0,0,0,.3)",
  },

  reward: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "3px",
  },

  addressCard: {
    marginTop: "18px",
    backgroundColor: "#e3d7c6",
    borderRadius: "12px",
    padding: "18px",
    boxShadow: "0 2px 4px rgba(0,0,0,.3)",
  },

  sectionTitle: {
    fontSize: "18px",
    margin: "0 0 10px",
  },

  addressInput: {
    width: "100%",
    height: "70px",
    borderRadius: "8px",
    border: "1px solid black",
    background: "transparent",
    padding: "10px",
    fontSize: "14px",
    resize: "none",
    boxSizing: "border-box",
    fontFamily: "Georgia, serif",
  },

  saveAddressBtn: {
    marginTop: "10px",
    width: "130px",
    height: "34px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#999",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "Georgia, serif",
  },

  orderCard: {
    backgroundColor: "#e3d7c6",
    borderRadius: "12px",
    padding: "18px",
    boxShadow: "0 2px 4px rgba(0,0,0,.3)",
  },

  orderList: {
    display: "flex",
    flexDirection: "column",
  },

  orderHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    fontSize: "14px",
    fontWeight: "bold",
    padding: "8px",
    borderBottom: "1px solid rgba(0,0,0,.3)",
  },

  orderItem: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    fontSize: "14px",
    padding: "8px",
    borderBottom: "1px solid rgba(0,0,0,.2)",
  },

  noOrder: {
    fontSize: "14px",
  },
};