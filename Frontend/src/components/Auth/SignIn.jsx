import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

const SignIn = ({ onSwitchToSignUp }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Basic validation
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    const result = await signIn(formData.email, formData.password);
    debugger;
    if (!result.success) {
      setError(result.error || "Log in failed Please try again!");
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card glassmorphism-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to continue your mental wellness journey</p>
        </div>

        {error && (
          <div className="auth-error">
            <span>⚠️</span>
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{" "}
            <button
              className="auth-switch"
              onClick={onSwitchToSignUp}
              type="button"
            >
              Sign up here
            </button>
          </p>
        </div>

        <div className="auth-demo">
          <div className="demo-accounts">
            <h3>Demo Accounts:</h3>
            <div className="demo-account">
              <strong>Email:</strong> demo@mindgarden.com
            </div>
            <div className="demo-account">
              <strong>Password:</strong> demo123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
