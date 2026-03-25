import "./login.css";

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-left">
        <img src="/images/hospital.png" alt="hospital" />
      </div>

      <div className="login-card">
        <img src="/images/logo.png" className="login-logo" />

        <h2>Welcome Back!</h2>

        <p>
          If you are an existing client, Please sign in below. If you are new,
          Please complete Sign In.
        </p>

        <label>Email or Phone</label>
        <input placeholder="Enter email or phone" />

        <label>Password</label>
        <input type="password" placeholder="Enter password" />

        <button className="login-btn">Log In</button>

        <p className="signup">
          Don’t have an account? <span>Sign Up</span>
        </p>
      </div>
    </div>
  );
}