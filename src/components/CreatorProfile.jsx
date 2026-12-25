function CreatorProfile() {
  return (
    <section className="creator-profile-page">
      <div className="profile-cover"></div>

      <div className="profile-container">
        <div className="profile-header">
          <img
            src="https://i.pravatar.cc/300?img=12"
            alt="Aarav Sharma"
            className="profile-avatar"
          />

          <div className="profile-main-info">
            <div className="profile-name-row">
              <div>
                <h1>Aarav Sharma <span>✓</span></h1>
                <p>Fashion & Lifestyle Creator</p>
              </div>

              <button className="collaborate-btn">
                Collaborate →
              </button>
            </div>

            <p className="profile-location">📍 Mumbai, India</p>

            <div className="social-links">
              <span>Instagram</span>
              <span>YouTube</span>
              <span>LinkedIn</span>
            </div>
          </div>
        </div>

        <div className="profile-grid">
          <div className="profile-left">
            <div className="profile-section">
              <h2>About</h2>
              <p>
                I'm a fashion and lifestyle creator passionate about
                helping brands connect with their audience through
                creative and engaging content.
              </p>
            </div>

            <div className="profile-section">
              <h2>Portfolio</h2>

              <div className="portfolio-grid">
                <img
                  src="https://picsum.photos/400/300?random=21"
                  alt="Portfolio"
                />
                <img
                  src="https://picsum.photos/400/300?random=22"
                  alt="Portfolio"
                />
                <img
                  src="https://picsum.photos/400/300?random=23"
                  alt="Portfolio"
                />
              </div>
            </div>

            <div className="profile-section">
              <h2>Services</h2>

              <div className="service-list">
                <div className="service-card">
                  <div>
                    <h3>Instagram Reel</h3>
                    <p>Creative branded short-form video</p>
                  </div>
                  <strong>₹5,000</strong>
                </div>

                <div className="service-card">
                  <div>
                    <h3>Instagram Stories</h3>
                    <p>3 promotional stories</p>
                  </div>
                  <strong>₹3,000</strong>
                </div>

                <div className="service-card">
                  <div>
                    <h3>Product Shoot</h3>
                    <p>Professional product promotion</p>
                  </div>
                  <strong>₹8,000</strong>
                </div>
              </div>
            </div>
          </div>

          <aside className="profile-right">
            <div className="profile-stats-card">
              <div>
                <strong>125K</strong>
                <span>Followers</span>
              </div>

              <div>
                <strong>4.9</strong>
                <span>Rating</span>
              </div>

              <div>
                <strong>86</strong>
                <span>Campaigns</span>
              </div>
            </div>

            <div className="profile-info-card">
              <h2>Creator Details</h2>

              <div>
                <span>Category</span>
                <strong>Fashion</strong>
              </div>

              <div>
                <span>Audience</span>
                <strong>18–34 Years</strong>
              </div>

              <div>
                <span>Availability</span>
                <strong className="available">Available</strong>
              </div>

              <div>
                <span>Starting Price</span>
                <strong>₹5,000</strong>
              </div>
            </div>

            <div className="profile-cta">
              <h3>Want to work together?</h3>
              <p>
                Send a collaboration request and start your campaign.
              </p>

              <button className="collaborate-btn">
                Send Request →
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default CreatorProfile;