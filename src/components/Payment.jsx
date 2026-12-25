function Payment() {
  return (
    <section className="payment-page">
      <div className="payment-container">

        <div className="payment-heading">
          <span className="page-label">SECURE PAYMENT</span>
          <h1>Complete your payment</h1>
          <p>
            Securely pay for your BrandLink collaboration.
          </p>
        </div>

        <div className="payment-grid">

          <div className="payment-method-card">
            <h2>Payment Method</h2>

            <div className="payment-methods">
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  defaultChecked
                />
                <span>UPI</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                />
                <span>Card</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                />
                <span>Net Banking</span>
              </label>
            </div>

            <div className="form-group">
              <label>UPI ID</label>
              <input
                type="text"
                placeholder="example@upi"
              />
            </div>

            <button className="pay-btn">
              Pay ₹5,000 →
            </button>

            <p className="secure-text">
              🔒 Your payment information is secure.
            </p>
          </div>

          <div className="payment-summary">
            <span>BOOKING SUMMARY</span>

            <h2>Summer Fashion Campaign</h2>

            <div className="payment-creator">
              <div className="payment-avatar">AS</div>

              <div>
                <strong>Aarav Sharma</strong>
                <span>Fashion Creator</span>
              </div>
            </div>

            <div className="payment-row">
              <span>Package</span>
              <strong>Instagram Reel</strong>
            </div>

            <div className="payment-row">
              <span>Service Fee</span>
              <strong>₹5,000</strong>
            </div>

            <div className="payment-row total">
              <span>Total Amount</span>
              <strong>₹5,000</strong>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Payment;