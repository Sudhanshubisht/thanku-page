import "./ThankYou.css";

const ThankYou = () => {
  return (
    <div className="thankyou-page">
      <div className="thankyou-card">
        <div className="thankyou-icon">✅</div>
        <h1>Thank You!</h1>
        <p>
          We’ve received your submission successfully.
          <br />
          Our team will get back to you shortly.
        </p>
        <a href="/" className="thankyou-btn">
            ← Go Back to Home
         </a>

      </div>
    </div>
  );
};

export default ThankYou;
