import { Link } from "react-router-dom";

export default function Register() {
  return (
    <section className="auth-page">
      <form className="auth-card">
        <p className="eyebrow">Create Account</p>
        <h1>Register</h1>

        <input type="text" placeholder="Full name" />
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />

        <button>Create Account</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}