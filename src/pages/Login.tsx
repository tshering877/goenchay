import React, { useEffect, useState } from "react";
import { User, Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

import loginbg from "../assets/loginbg.png";
import logo from "../assets/logo.png";

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate("/profile");
      }
    });
  }, [navigate]);

  function validPassword(pass: string) {
    return pass.length >= 6 && /[\d!@#$%^&*(),.?":{}|<>]/.test(pass);
  }

  async function handleSubmit() {
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanEmail || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    if (!validPassword(password)) {
      setMessage(
        "Password must be at least 6 characters and include a number or special character."
      );
      return;
    }

    if (mode === "signup") {
      if (!cleanName) {
        setMessage("Please enter your name.");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      const { error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: cleanName,
          },
        },
      });

      if (error) {
        setMessage(
          error.message.toLowerCase().includes("already")
            ? "Account already exists. Please login."
            : error.message
        );
        return;
      }

      localStorage.setItem("pendingProfileName", cleanName);
      localStorage.setItem("pendingProfileEmail", cleanEmail);

      setMessage("Account created successfully.");
      navigate("/profile");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error) {
      setMessage("Wrong email or password.");
      return;
    }

    navigate("/profile");
  }

  async function handleForgotPassword() {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setMessage("Please enter your email first.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: "http://localhost:5173/reset-password",
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Password reset link sent to your email.");
    }
  }

  async function handleSocialLogin(provider: "google" | "facebook") {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: "http://localhost:5173/profile",
      },
    });

    if (error) {
      setMessage(error.message);
    }
  }

  function switchMode(newMode: "login" | "signup") {
    setMode(newMode);
    setMessage("");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <div style={styles.page}>
      <section style={styles.left}>
        <img src={loginbg} style={styles.sideImg} />

        <div style={styles.toggleBox}>
          <button
            type="button"
            onClick={() => switchMode("login")}
            style={{
              ...styles.toggleBtn,
              ...(mode === "login" ? styles.activeBtn : styles.inactiveBtn),
            }}
          >
            LOGIN
          </button>

          <button
            type="button"
            onClick={() => switchMode("signup")}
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
        <img src={logo} style={styles.logo} />

        <form style={styles.form}>
          {mode === "signup" && (
            <InputRow
              icon={<User size={26} />}
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <InputRow
            icon={<Mail size={26} />}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputRow
            icon={<Lock size={26} />}
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {mode === "signup" && (
            <InputRow
              icon={<Lock size={26} />}
              placeholder="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          )}

          {message && <p style={styles.message}>{message}</p>}

          {mode === "login" && (
            <p style={styles.forgot} onClick={handleForgotPassword}>
              Forgot Password?
            </p>
          )}

          <button type="button" style={styles.submitBtn} onClick={handleSubmit}>
            {mode === "login" ? "LOGIN" : "SIGN UP"}
          </button>
        </form>

        {mode === "login" && (
          <div style={styles.socialArea}>
            <p style={styles.socialTitle}>Or Login With</p>

            <div style={styles.socials}>
              <button
                type="button"
                style={styles.socialBtn}
                onClick={() => handleSocialLogin("google")}
              >
                Google
              </button>

              <button
                type="button"
                style={styles.socialBtn}
                onClick={() => handleSocialLogin("facebook")}
              >
                Facebook
              </button>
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
  },

  activeBtn: {
    backgroundColor: "#4b2d22",
    color: "white",
  },

  inactiveBtn: {
    backgroundColor: "#eee7dc",
    color: "black",
  },

  right: {
    height: "100%",
    padding: "10px 60px 15px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  logo: {
    width: "160px",
    height: "160px",
    objectFit: "contain",
  },

  form: {
    width: "88%",
  },

  inputRow: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    borderBottom: "1px solid #555",
    padding: "6px 0",
    marginBottom: "16px",
  },

  icon: {
    color: "#aaa",
    width: "36px",
    display: "flex",
    justifyContent: "center",
  },

  input: {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "17px",
    fontFamily: "Georgia, serif",
  },

  message: {
    color: "red",
    fontSize: "15px",
    margin: "4px 0 10px",
  },

  forgot: {
    color: "red",
    fontSize: "16px",
    cursor: "pointer",
  },

  submitBtn: {
    display: "block",
    marginLeft: "auto",
    width: "190px",
    height: "52px",
    border: "none",
    borderRadius: "35px",
    backgroundColor: "#6b5044",
    color: "white",
    fontSize: "17px",
    fontWeight: 800,
    fontFamily: "Georgia, serif",
    cursor: "pointer",
  },

  socialArea: {
    width: "88%",
    marginTop: "25px",
    textAlign: "center",
  },

  socialTitle: {
    fontSize: "17px",
  },

  socials: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  socialBtn: {
    border: "none",
    borderRadius: "20px",
    padding: "10px 24px",
    backgroundColor: "#d8cbb8",
    cursor: "pointer",
    fontFamily: "Georgia, serif",
    fontSize: "16px",
  },
};