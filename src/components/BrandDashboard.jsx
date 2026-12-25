import { useNavigate } from "react-router-dom";

function BrandDashboard() {
    const navigate = useNavigate();
  return (
    <section className="dashboard-page">
      <div className="dashboard-container">

        <div className="dashboard-header">
          <div>
            <span className="page-label">BRAND DASHBOARD</span>
            <h1>Welcome back, UrbanStyle 👋</h1>
            <p>Manage your campaigns and creator collaborations.</p>
          </div>

         <button className="dashboard-action" onClick={() => navigate("/create-campaign")}>
          + Create Campaign</button>
        </div>

        <div className="dashboard-stats">
          <div className="dashboard-stat">
            <span>Total Campaigns</span>
            <strong>12</strong>
            <small>+2 this month</small>
          </div>

          <div className="dashboard-stat">
            <span>Active Campaigns</span>
            <strong>5</strong>
            <small>3 creators selected</small>
          </div>

          <div className="dashboard-stat">
            <span>Applications</span>
            <strong>38</strong>
            <small>12 new applications</small>
          </div>

          <div className="dashboard-stat">
            <span>Total Spent</span>
            <strong>₹2.4L</strong>
            <small>This year</small>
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
                <div className="campaign-icon">SF</div>

                <div className="dashboard-campaign-info">
                  <h3>Summer Fashion Campaign</h3>
                  <p>Fashion • 3 Creators Required</p>
                </div>

                <div className="dashboard-status">
                  <span>Active</span>
                  <strong>₹25,000</strong>
                </div>
              </div>

              <div className="dashboard-campaign">
                <div className="campaign-icon">BL</div>

                <div className="dashboard-campaign-info">
                  <h3>Beauty Product Launch</h3>
                  <p>Beauty • 5 Creators Required</p>
                </div>

                <div className="dashboard-status">
                  <span>Active</span>
                  <strong>₹40,000</strong>
                </div>
              </div>

              <div className="dashboard-campaign">
                <div className="campaign-icon">TR</div>

                <div className="dashboard-campaign-info">
                  <h3>Travel Experience Campaign</h3>
                  <p>Travel • 3 Creators Required</p>
                </div>

                <div className="dashboard-status">
                  <span>Reviewing</span>
                  <strong>₹50,000</strong>
                </div>
              </div>
            </div>

            <div className="dashboard-card">
              <div className="dashboard-card-heading">
                <h2>Recent Creator Applications</h2>
                <button>View All</button>
              </div>

              <div className="application-row">
                <div>
                  <strong>Aarav Sharma</strong>
                  <span>Applied for Summer Fashion Campaign</span>
                </div>

                <span className="application-accepted">
                  Review
                </span>
              </div>

              <div className="application-row">
                <div>
                  <strong>Neha Kapoor</strong>
                  <span>Applied for Beauty Product Launch</span>
                </div>

                <span className="application-pending">
                  Pending
                </span>
              </div>

              <div className="application-row">
                <div>
                  <strong>Riya Mehta</strong>
                  <span>Applied for Travel Campaign</span>
                </div>

                <span className="application-pending">
                  Pending
                </span>
              </div>
            </div>

          </div>

          <aside className="dashboard-sidebar">

            <div className="dashboard-profile-card">
              <div className="dashboard-avatar">US</div>

              <h3>UrbanStyle India</h3>
              <p>Fashion & Lifestyle Brand</p>

              <div className="profile-completion">
                <div>
                  <span>Company Profile</span>
                  <strong>92%</strong>
                </div>

                <div className="progress-bar">
                  <div style={{ width: "92%" }}></div>
                </div>
              </div>

              <button>Edit Company Profile</button>
            </div>

            <div className="dashboard-card quick-card">
              <h2>Quick Actions</h2>

              <button>＋ Create Campaign</button>
              <button>🔍 Find Creators</button>
              <button>📋 Manage Applications</button>
              <button>💳 Payment History</button>
            </div>

          </aside>
        </div>

      </div>
    </section>
  );
}

export default BrandDashboard;