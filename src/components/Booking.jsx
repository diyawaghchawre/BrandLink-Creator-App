import { useNavigate } from "react-router-dom";

function Booking() {
  const navigate = useNavigate();
  return (
    <section className="booking-page">
      <div className="booking-container">

        <div className="booking-heading">
          <span className="page-label">COLLABORATION REQUEST</span>
          <h1>Apply for this campaign</h1>
          <p>
            Send your collaboration details to the brand.
          </p>
        </div>

        <div className="booking-grid">

          <div className="booking-form-card">
            <h2>Application Details</h2>

            <div className="form-group">
              <label>Select Package</label>

              <select>
                <option>Instagram Reel — ₹5,000</option>
                <option>Reel + 3 Stories — ₹8,000</option>
                <option>Product Shoot — ₹10,000</option>
              </select>
            </div>

            <div className="form-group">
              <label>Message to Brand</label>

              <textarea
                rows="5"
                placeholder="Tell the brand why you're a good fit..."
              ></textarea>
            </div>

            <div className="form-group">
              <label>Expected Delivery Date</label>

              <input type="date" />
            </div>

            <button
              className="apply-btn" onClick={() => navigate("/payment")}>
               Proceed to Payment →
               </button>
          </div>

          <div className="booking-summary">
            <span>CAMPAIGN</span>
            <h2>Summer Fashion Campaign</h2>

            <div className="summary-row">
              <span>Brand</span>
              <strong>UrbanStyle India</strong>
            </div>

            <div className="summary-row">
              <span>Category</span>
              <strong>Fashion</strong>
            </div>

            <div className="summary-row">
              <span>Duration</span>
              <strong>2 Weeks</strong>
            </div>

            <div className="summary-row">
              <span>Campaign Budget</span>
              <strong>₹25,000</strong>
            </div>

            <div className="summary-divider"></div>

            <p>
              After your application is accepted by the brand,
              you can proceed with the booking and payment.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Booking;