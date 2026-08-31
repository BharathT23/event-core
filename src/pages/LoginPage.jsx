import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/loginPage.css";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    // For now, successful login opens Business Information page
    navigate("/business");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-header">
          <span>EVENTCORE</span>
          <h1>Welcome Back</h1>
          <p>Sign in to continue to your form builder.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="login-field">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-submit">
            Sign In
          </button>

        </form>

      </div>

    </div>
  );
}

export default LoginPage;