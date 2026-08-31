import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/signIn.css";

function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    let isValid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === "") {
      setEmailError("Email is required");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      isValid = false;
    } else {
      setEmailError("");
    }

    // Password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (password === "") {
      setPasswordError("Password is required");
      isValid = false;
    } else if (!passwordRegex.test(password)) {
      setPasswordError(
        "Password must have 8 characters, 1 uppercase, 1 lowercase and 1 number"
      );
      isValid = false;
    } else {
      setPasswordError("");
    }

    // Navigate only when everything is valid
    if (isValid) {
      navigate("/home");
    }
  };

  return (
    <div className="signin-page">

      <div className="signin-card">

        <div className="signin-brand">

          <span className="brand-label">
            EVENTCORE
          </span>

          <h1>
            Build better forms.
            <br />
            Faster.
          </h1>

          <p>
            Create, customize and generate professional forms
            for your business from one powerful workspace.
          </p>

          <div className="signin-features">
            <p>✓ Dynamic Form Builder</p>
            <p>✓ Professional Customization</p>
            <p>✓ Live Preview & Generation</p>
          </div>

        </div>


        <div className="signin-form-section">

          <div className="signin-heading">

            <h2>Welcome Back</h2>

            <p>
              Sign in to continue to EventCore.
            </p>

          </div>


          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="signin-field">

              <label>Email Address</label>

              <input
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
              />

              {emailError && (
                <span className="validation-error">
                  {emailError}
                </span>
              )}

            </div>


            {/* PASSWORD */}

            <div className="signin-field">

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
              />

              {passwordError && (
                <span className="validation-error">
                  {passwordError}
                </span>
              )}

            </div>


            <div className="signin-options">

              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-btn"
              >
                Forgot password?
              </button>

            </div>


            <button
              type="submit"
              className="signin-submit"
            >
              Sign In
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default SignIn;