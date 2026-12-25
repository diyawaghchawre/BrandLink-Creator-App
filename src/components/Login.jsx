import { useNavigate } from "react-router-dom";
import { BrandMark } from "./Navbar";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/creator-dashboard");
  };

  return (
    <section className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="logo-icon">
            <BrandMark />
          </div>
          <span>BrandLink</span>
        </div>

        <div className="auth-content">
          <span className="page-label">BRAND × CREATOR COLLABORATION</span>

          <h1>
            Turn ideas into
            <span> collaborations.</span>
          </h1>

          <p>
            Connect with creators, discover campaigns and
            grow your brand through meaningful partnerships.
          </p>

          <div className="auth-features">
            <div>
              <strong>1,200+</strong>
              <span>Creators</span>
            </div>

            <div>
              <strong>350+</strong>
              <span>Campaigns</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Categories</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="login-card">
          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Login to your BrandLink account</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="login-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#">Forgot password?</a>
            </div>

            <button type="submit" className="auth-btn">
              Login
              <span>→</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <p className="signup-text">
            Don't have an account?
          <a href="#" onClick={(e) => {  
             e.preventDefault(); navigate("/signup");
          }}> Create one</a>         
           </p>
        </div>
      </div>
    </section>
  );
}

export default Login;