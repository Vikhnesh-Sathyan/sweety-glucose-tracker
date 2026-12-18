
import { Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-brand">
          <h1>Sweety</h1>
          <p>Blood Glucose Tracker</p>
        </div>

        <div className="signup-heading">
          <h2>Create your account</h2>
          <p>Start tracking your glucose readings.</p>
        </div>

        <form className="signup-form">
          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Create a password"
              required
              minLength={6}
            />
          </div>

          <button type="submit">Create Account</button>
        </form>

        <p className="signup-login-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
