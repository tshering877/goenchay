import { useState } from "react";
import { User, Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import loginbg from "../assets/loginbg.png";
import logo from "../assets/logo.png";

const img = {
  side: loginbg,
  logo: logo,
};

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/profile", {
      state: {
        name: mode === "signup" && name ? name : email || "Guest",
        email: email,
      },
    });
  };

  return (
    <div style={styles.page}>
      <section style={styles.left}>
        <img src={img.side} style={styles.sideImg} />

        <div style={styles.toggleBox}>
          <button
            onClick={() => setMode("login")}
            style={{
              ...styles.toggleBtn,
              ...(mode === "login" ? styles.activeBtn : styles.inactiveBtn),
            }}
          >
            LOGIN
          </button>

          <button
            onClick={() => setMode("signup")}
            style={{
              ...styles.toggleBtn,
              ...(mode === "signup" ? styles.activeBtn : styles.inactiveBtn),
            }}
          >
            SIGN UP
          </button>
        </div>
      </section>

      <section style={styles.right}>
        <img src={img.logo} style={styles.logo} />

        <form style={styles.form}>
          {mode === "signup" && (
            <InputRow
              icon={<User size={28} />}
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <InputRow
            icon={mode === "signup" ? <Mail size={28} /> : <User size={28} />}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputRow icon={<Lock size={28} />} placeholder="Password" type="password" />

          {mode === "signup" && (
            <InputRow
              icon={<Lock size={28} />}
              placeholder="Confirm Password"
              type="password"
            />
          )}

          {mode === "login" && <p style={styles.forgot}>Forgot Password?</p>}

          <button type="button" style={styles.submitBtn} onClick={goToProfile}>
            {mode === "login" ? "LOGIN" : "SIGN UP"}
          </button>
        </form>

        {mode === "login" && (
          <div style={styles.socialArea}>
            <p style={styles.socialTitle}>Or Login With</p>

            <div style={styles.socials}>
              <div style={styles.socialItem}>
                <span style={styles.google}>G</span>
                <span>Google</span>
              </div>

              <div style={styles.divider}></div>

              <div style={styles.socialItem}>
                <span style={styles.facebook}>f</span>
                <span>Facebook</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

type InputProps = {
  icon: React.ReactNode;
  placeholder: string;
  type?: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
};

function InputRow({
  icon,
  placeholder,
  type = "text",
  value,
  onChange,
}: InputProps) {
  return (
    <div style={styles.inputRow}>
      <div style={styles.icon}>{icon}</div>

      <input
        type={type}
        placeholder={placeholder}
        style={styles.input}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    height: "calc(100vh - 68px)",
    backgroundColor: "#eee7dc",
    display: "grid",
    gridTemplateColumns: "40% 60%",
    fontFamily: "Georgia, serif",
    overflow: "hidden",
  },

  left: {
    position: "relative",
    height: "100%",
    overflow: "hidden",
  },

  sideImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  toggleBox: {
    position: "absolute",
    right: "-20px",
    top: "33%",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },

  toggleBtn: {
    width: "205px",
    height: "88px",
    border: "none",
    borderRadius: "45px",
    fontSize: "28px",
    fontWeight: 800,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
    transition: "0.3s",
  },

  activeBtn: {
    backgroundColor: "#4b2d22",
    color: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },

  inactiveBtn: {
    backgroundColor: "#eee7dc",
    color: "black",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },

  right: {
    height: "100%",
    padding: "10px 60px 15px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    boxSizing: "border-box",
  },

  logo: {
    width: "180px",
    height: "180px",
    objectFit: "contain",
    marginBottom: "8px",
  },

  form: {
    width: "88%",
  },

  inputRow: {
    display: "flex",
    alignItems: "center",
    gap: "22px",
    borderBottom: "1px solid #555",
    padding: "6px 0",
    marginBottom: "18px",
  },

  icon: {
    color: "#aaa",
    width: "40px",
    display: "flex",
    justifyContent: "center",
  },

  input: {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "18px",
    fontFamily: "Georgia, serif",
  },

  forgot: {
    color: "red",
    fontSize: "18px",
    margin: "8px 0 18px",
  },

  submitBtn: {
    display: "block",
    marginLeft: "auto",
    width: "210px",
    height: "58px",
    border: "none",
    borderRadius: "35px",
    backgroundColor: "#6b5044",
    color: "white",
    fontSize: "18px",
    fontWeight: 800,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  socialArea: {
    width: "88%",
    marginTop: "30px",
    textAlign: "center",
  },

  socialTitle: {
    fontSize: "18px",
    marginBottom: "20px",
  },

  socials: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "40px",
  },

  socialItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "18px",
  },

  google: {
    fontSize: "30px",
    fontWeight: 700,
    color: "#4285F4",
  },

  facebook: {
    backgroundColor: "#1877f2",
    color: "white",
    width: "30px",
    height: "30px",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: "20px",
  },

  divider: {
    width: "1px",
    height: "35px",
    backgroundColor: "#aaa",
  },
};