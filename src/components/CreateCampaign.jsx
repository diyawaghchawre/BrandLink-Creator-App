import { useNavigate } from "react-router-dom";

function CreateCampaign() {
  const navigate = useNavigate();

  const handleCreateCampaign = (e) => {
    e.preventDefault();
    alert("Campaign created successfully!");
    navigate("/brand-dashboard");
  };

  return (
    <section className="create-campaign-page">
      <div className="create-campaign-container">

        <div className="create-campaign-heading">
          <span className="page-label">CREATE CAMPAIGN</span>
          <h1>Launch your next campaign.</h1>
          <p>
            Tell creators about your campaign and find the right
            talent for your brand.
          </p>
        </div>

        <form
          className="campaign-form-card"
          onSubmit={handleCreateCampaign}
        >
          <div className="form-section">
            <h2>Campaign Information</h2>
            <p>Basic details about your campaign.</p>

            <div className="form-group">
              <label>Campaign Title</label>
              <input
                type="text"
                placeholder="e.g. Summer Fashion Campaign"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select required>
                  <option value="">Select category</option>
                  <option>Fashion</option>
                  <option>Beauty</option>
                  <option>Food</option>
                  <option>Travel</option>
                  <option>Technology</option>
                  <option>Fitness</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location</label>
                <select required>
                  <option value="">Select location</option>
                  <option>Remote</option>
                  <option>Mumbai</option>
                  <option>Pune</option>
                  <option>Delhi</option>
                  <option>Bangalore</option>
                  <option>Goa</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Campaign Description</label>
              <textarea
                rows="5"
                placeholder="Describe your campaign, brand and what you want creators to promote..."
                required
              ></textarea>
            </div>
          </div>

          <div className="form-section">
            <h2>Campaign Requirements</h2>
            <p>Define what you need from creators.</p>

            <div className="form-group">
              <label>Content Requirements</label>
              <textarea
                rows="4"
                placeholder="e.g. 1 Instagram Reel + 3 Stories"
                required
              ></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Budget</label>
                <input
                  type="number"
                  placeholder="₹25,000"
                  required
                />
              </div>

              <div className="form-group">
                <label>Creators Required</label>
                <input
                  type="number"
                  placeholder="3"
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Date</label>
                <input type="date" required />
              </div>

              <div className="form-group">
                <label>End Date</label>
                <input type="date" required />
              </div>
            </div>
          </div>

          <div className="campaign-form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/brand-dashboard")}
            >
              Cancel
            </button>

            <button type="submit" className="create-btn">
              Create Campaign →
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}

export default CreateCampaign;