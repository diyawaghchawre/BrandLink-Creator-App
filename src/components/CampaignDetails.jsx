import { useNavigate } from "react-router-dom";

function CampaignDetails() {
const navigate = useNavigate();
  return (
    <section className="campaign-details-page">
      <div className="campaign-details-container">

        <div className="campaign-detail-header">
          <div>
            <span className="campaign-category">Fashion</span>
            <h1>Summer Fashion Campaign</h1>
            <p>Posted by UrbanStyle India</p>
          </div>

          <span className="open-status">● Open</span>
        </div>

        <div className="campaign-detail-grid">

          <div className="campaign-detail-main">

            <div className="detail-card">
              <h2>About the Campaign</h2>

              <p>
                UrbanStyle is looking for creative fashion creators
                to promote its upcoming summer collection through
                engaging social media content.
              </p>

              <p>
                Selected creators will collaborate with the brand
                and create authentic content showcasing the latest
                summer fashion products.
              </p>
            </div>

            <div className="detail-card">
              <h2>Campaign Requirements</h2>

              <ul className="requirements-list">
                <li>1 Instagram Reel</li>
                <li>3 Instagram Stories</li>
                <li>Creative product showcase</li>
                <li>Minimum 50K followers</li>
                <li>Fashion or Lifestyle niche</li>
              </ul>
            </div>

            <div className="detail-card">
              <h2>What You'll Get</h2>

              <div className="benefits-grid">
                <div>
                  <strong>₹25,000</strong>
                  <span>Total Budget</span>
                </div>

                <div>
                  <strong>2 Weeks</strong>
                  <span>Campaign Duration</span>
                </div>

                <div>
                  <strong>3</strong>
                  <span>Creators Needed</span>
                </div>

                <div>
                  <strong>Remote</strong>
                  <span>Location</span>
                </div>
              </div>
            </div>

          </div>

          <aside className="campaign-detail-sidebar">

            <div className="apply-card">
              <span>CAMPAIGN BUDGET</span>

              <h2>₹25,000</h2>

              <p>Budget available for selected creators</p>

              <button className="apply-btn" onClick={() => navigate("/booking")}>
               Apply Now →
               </button>

              <small>
                You can apply only once for this campaign.
              </small>
            </div>

            <div className="brand-card">
              <h3>About the Brand</h3>

              <div className="brand-info">
                <div className="brand-logo">US</div>

                <div>
                  <strong>UrbanStyle India</strong>
                  <span>Fashion Brand</span>
                </div>
              </div>

              <div className="brand-stats">
                <div>
                  <strong>4.8</strong>
                  <span>Rating</span>
                </div>

                <div>
                  <strong>42</strong>
                  <span>Campaigns</span>
                </div>
              </div>
            </div>

          </aside>

        </div>
      </div>
    </section>
  );
}

export default CampaignDetails;