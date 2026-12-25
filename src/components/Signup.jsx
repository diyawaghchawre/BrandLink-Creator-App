import { BrandMark } from "./Navbar";

function Signup() {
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
          <span className="page-label">
            JOIN BRANDLINK
          </span>

          <h1>
            Build meaningful
            <span> collaborations.</span>
          </h1>

          <p>
            Whether you're a brand looking for creators or
            a creator looking for opportunities, BrandLink
            brings both together.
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
        <div className="login-card signup-card">

          <div className="login-heading">
            <h2>Create your account</h2>
            <p>Join BrandLink and start collaborating</p>
          </div>

          <form>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
              />
            </div>

            <div className="form-group">
              <label>Join as</label>

              <div className="role-options">

                <label className="role-card">
                  <input
                    type="radio"
                    name="role"
                    value="creator"
                  />
                  <div>
                    <strong>Creator</strong>
                    <span>Showcase your work</span>
                  </div>
                </label>

                <label className="role-card">
                  <input
                    type="radio"
                    name="role"
                    value="brand"
                  />
                  <div>
                    <strong>Brand</strong>
                    <span>Find the right creators</span>
                  </div>
                </label>

              </div>
            </div>

            <button
              type="submit"
              className="auth-btn"
            >
              Create Account
              <span>→</span>
            </button>

          </form>

          <p className="signup-text">
            Already have an account?
            <a href="/login"> Login</a>
          </p>

        </div>
      </div>
    </section>
  );
}

export default Signup;