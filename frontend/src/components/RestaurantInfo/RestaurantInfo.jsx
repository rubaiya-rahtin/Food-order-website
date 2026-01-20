import "./RestaurantInfo.css";

const RestaurantInfo = () => {
  return (
    <div className="restaurant-info">
      <div className="info-card">
        <div className="info-icon">🚚</div>
        <h3>Free Delivery</h3>
        <p>On orders above $50. Enjoy fast and free delivery to your doorstep.</p>
      </div>

      <div className="info-card">
        <div className="info-icon">⏱️</div>
        <h3>Quick Delivery</h3>
        <p>Get your food within 30 minutes. We guarantee fast service every time.</p>
      </div>

      <div className="info-card">
        <div className="info-icon">⭐</div>
        <h3>Quality Assured</h3>
        <p>All meals are prepared fresh by our professional chefs using quality ingredients.</p>
      </div>

      <div className="info-card">
        <div className="info-icon">🛡️</div>
        <h3>Secure Payment</h3>
        <p>Your payments are encrypted and safe. We support all major payment methods.</p>
      </div>
    </div>
  );
};

export default RestaurantInfo;
