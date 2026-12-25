function CreatorDashboard() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-container">

        <div className="dashboard-header">
          <div>
            <span className="page-label">CREATOR DASHBOARD</span>
            <h1>Welcome back, Aarav 👋</h1>
            <p>Manage your collaborations and track your work.</p>
          </div>

          <button className="dashboard-action">
            Browse Campaigns →
          </button>
        </div>

        <div className="dashboard-stats">
          <div className="dashboard-stat">
            <span>Active Campaigns</span>
            <strong>3</strong>
            <small>+1 this month</small>
          </div>

          <div className="dashboard-stat">
            <span>Applications</span>
            <strong>12</strong>
            <small>4 pending</small>
          </div>

          <div className="dashboard-stat">
            <span>Total Earnings</span>
            <strong>₹48K</strong>
            <small>+₹12K this month</small>
          </div>

          <div className="dashboard-stat">
            <span>Rating</span>
            <strong>4.9 ★</strong>
            <small>86 collaborations</small>
          </div>
        </div>

        <div className="dashboard-grid">

          <div className="dashboard-main">

            <div className="dashboard-card">
              <div className="dashboard-card-heading">
                <h2>Active Campaigns</h2>
                <button>View All</button>
              </div>

              <div className="dashboard-campaign">
                <div className="campaign-icon">US</div>

                <div className="dashboard-campaign-info">
                  <h3>Summer Fashion Campaign</h3>
                  <p>UrbanStyle India • Fashion</p>
                </div>

                <div className="dashboard-status">
                  <span>In Progress</span>
                  <strong>₹8,000</strong>
                </div>
              </div>

              <div className="dashboard-campaign">
                <div className="campaign-icon">BT</div>

                <div className="dashboard-campaign-info">
                  <h3>Beauty Product Launch</h3>
                  <p>BeautyTrend • Beauty</p>
                </div>

                <div className="dashboard-status">
                  <span>In Progress</span>
                  <strong>₹6,000</strong>
                </div>
              </div>

              <div className="dashboard-campaign">
                <div className="campaign-icon">TS</div>

                <div className="dashboard-campaign-info">
                  <h3>Tech Review Campaign</h3>
                  <p>TechSphere • Technology</p>
                </div>

                <div className="dashboard-status">
                  <span>Pending</span>
                  <strong>₹10,000</strong>
                </div>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="dashboard-card-heading">
                <h2>Recent Applications</h2>
                <button>View All</button>
              </div>

              <div className="application-row">
                <div>
                  <strong>Food Brand Promotion</strong>
                  <span>Applied 2 days ago</span>
                </div>

                <span className="application-pending">
                  Pending
                </span>
              </div>

              <div className="application-row">
                <div>
                  <strong>Travel Experience Campaign</strong>
                  <span>Applied 5 days ago</span>
                </div>

                <span className="application-accepted">
                  Accepted
                </span>
              </div>

            </div>

          </div>

          <aside className="dashboard-sidebar">

            <div className="dashboard-profile-card">
              <div className="dashboard-avatar">AS</div>

              <h3>Aarav Sharma</h3>
              <p>Fashion & Lifestyle Creator</p>

              <div className="profile-completion">
                <div>
                  <span>Profile Completion</span>
                  <strong>85%</strong>
                </div>

                <div className="progress-bar">
                  <div></div>
                </div>
              </div>

              <button>Edit Profile</button>
            </div>

            <div className="dashboard-card quick-card">
              <h2>Quick Actions</h2>

              <button>🔍 Find Campaigns</button>
              <button>📁 Update Portfolio</button>
              <button>💰 View Earnings</button>
              <button>⚙️ Account Settings</button>
            </div>

          </aside>

        </div>

      </div>
    </section>
  );
}

export default CreatorDashboard;