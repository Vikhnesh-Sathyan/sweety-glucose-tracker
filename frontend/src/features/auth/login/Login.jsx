
import "./Login.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <h1>Sweety</h1>
          <p>Blood Glucose Tracker</p>
        </div>

        <div className="login-heading">
          <h2>Welcome back!</h2>
          <p>Sign in to manage your glucose readings.</p>
        </div>

        <form className="login-form">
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
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit">Sign In</button>
        </form>

        <p className="signup-link">
          Don't have an account? <a href="/signup">Create account</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
