import { useState } from "react";
import { useCart } from "../store/cart";

export default function Checkout() {
  const { items, clear } = useCart();
  const [step, setStep] = useState(1);
  const [deliveryType, setDeliveryType] = useState("click-collect");
  const [contact, setContact] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    postcode: "",
  });
  const [selectedStore, setSelectedStore] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
  });

  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  const shipping = deliveryType === "delivery" ? 2.99 : 0;
  const finalTotal = total + shipping;

  const stores = [
    { id: 1, name: "Cakebox Walworth", address: "353 Walworth Rd, London SE17 2AW", distance: "1.2 MILES" },
    { id: 2, name: "Cakebox Brixton", address: "123 Brixton Rd, London SW9 6DE", distance: "2.1 MILES" },
    { id: 3, name: "Cakebox Peckham", address: "456 Peckham High St, London SE15 5DL", distance: "0.8 MILES" },
  ];

  const timeSlots = [
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", 
    "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM"
  ];

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const placeOrder = () => {
    alert(`Order placed successfully! Total: £${finalTotal.toFixed(2)}`);
    clear();
    setStep(1);
  };

  const renderCheckoutHeader = () => (
    <div style={{ background: "#fff", borderBottom: "1px solid #eee", marginBottom: 16 }}>
      {/* Mobile Status Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px", fontSize: 12, color: "#666" }}>
        <span>9:41</span>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span>📶</span>
          <span>📶</span>
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>
      
      {/* Checkout Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", maxWidth: 600, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>🔒</span>
          <span style={{ fontSize: 14, color: "#666" }}>Secure Checkout</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 700, color: "#8A2BE2", fontSize: 18 }}>Cakebox</span>
          <span style={{ fontSize: 16 }}>▼</span>
        </div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {renderCheckoutHeader()}
      
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Checkout</h1>
      
      {/* Order Summary */}
      <div style={{ border: "1px solid #eee", borderRadius: 8, padding: 16, marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ fontWeight: 600 }}>Order summary</h3>
          <span>▼</span>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {items.map((i) => (
            <div key={i.key} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{i.qty}× {i.name}</span>
              <span>£{(i.qty * i.price).toFixed(2)}</span>
            </div>
          ))}
          <hr style={{ margin: "8px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
            <span>Total</span>
            <span>£{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Contact</h3>
        <input
          type="email"
          placeholder="Email Address"
          value={contact.email}
          onChange={(e) => setContact({ ...contact, email: e.target.value })}
          style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 12 }}
        />
        <label style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
          <input type="checkbox" style={{ marginRight: 8 }} />
          You can create an account after checkout
        </label>
        <label style={{ display: "flex", alignItems: "center" }}>
          <input type="checkbox" style={{ marginRight: 8 }} />
          Yes, send me exclusive offers and new products by email
        </label>
      </div>

      {/* Delivery Type Selection */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Select a delivery type</h3>
        <label style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
          <input
            type="radio"
            name="delivery"
            value="click-collect"
            checked={deliveryType === "click-collect"}
            onChange={(e) => setDeliveryType(e.target.value)}
            style={{ marginRight: 8 }}
          />
          Click & Collect <span style={{ color: "green", marginLeft: 8 }}>FREE</span>
        </label>
        <label style={{ display: "flex", alignItems: "center" }}>
          <input
            type="radio"
            name="delivery"
            value="delivery"
            checked={deliveryType === "delivery"}
            onChange={(e) => setDeliveryType(e.target.value)}
            style={{ marginRight: 8 }}
          />
          Postal Delivery <span style={{ color: "#666", marginLeft: 8 }}>£2.99</span>
        </label>
      </div>

      {/* Click & Collect Store Selection */}
      {deliveryType === "click-collect" && (
        <div style={{ marginBottom: 24 }}>
          <input
            type="text"
            placeholder="Postcode"
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 12 }}
          />
          <button
            onClick={() => setStep(2)}
            style={{ width: "100%", background: "#8A2BE2", color: "#fff", padding: "12px", borderRadius: 8 }}
          >
            Find nearest Cakebox Store
          </button>
        </div>
      )}

      {/* Delivery Address Fields */}
      {deliveryType === "delivery" && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Shipping Address</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <input
              type="text"
              placeholder="First Name"
              value={contact.firstName}
              onChange={(e) => setContact({ ...contact, firstName: e.target.value })}
              style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={contact.lastName}
              onChange={(e) => setContact({ ...contact, lastName: e.target.value })}
              style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
            />
          </div>
          <input
            type="tel"
            placeholder="Phone Number"
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 12 }}
          />
          <input
            type="text"
            placeholder="Billing Address"
            value={contact.address}
            onChange={(e) => setContact({ ...contact, address: e.target.value })}
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 12 }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <input
              type="text"
              placeholder="City"
              value={contact.city}
              onChange={(e) => setContact({ ...contact, city: e.target.value })}
              style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
            />
            <input
              type="text"
              placeholder="Postcode"
              value={contact.postcode}
              onChange={(e) => setContact({ ...contact, postcode: e.target.value })}
              style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
            />
          </div>
        </div>
      )}

      <label style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
        <input type="checkbox" style={{ marginRight: 8 }} />
        Text me with news and offers
      </label>

      <button
        onClick={handleNext}
        disabled={!contact.email || (deliveryType === "click-collect" && !selectedStore)}
        style={{ width: "100%", background: "#8A2BE2", color: "#fff", padding: "16px", borderRadius: 8, fontSize: 16, fontWeight: 600, opacity: (!contact.email || (deliveryType === "click-collect" && !selectedStore)) ? 0.6 : 1 }}
      >
        CONTINUE TO PAYMENT
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {renderCheckoutHeader()}
      
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Select Store</h1>
      
      <div style={{ marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Enter your location"
          style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 16 }}
        />
        
        <div style={{ display: "flex", border: "1px solid #eee", borderRadius: 8, overflow: "hidden" }}>
          <button style={{ flex: 1, padding: "12px", background: "#8A2BE2", color: "#fff", border: "none" }}>Show List</button>
          <button style={{ flex: 1, padding: "12px", background: "#fff", color: "#000", border: "none" }}>Show Map</button>
        </div>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {stores.map((store) => (
          <div key={store.id} style={{ border: "1px solid #eee", borderRadius: 8, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h3 style={{ fontWeight: 600 }}>{store.name}</h3>
              <span style={{ color: "#666", fontSize: 14 }}>{store.distance}</span>
            </div>
            <p style={{ color: "#666", marginBottom: 12 }}>{store.address}</p>
            <button
              onClick={() => {
                setSelectedStore(store);
                setStep(3);
              }}
              style={{ background: "#8A2BE2", color: "#fff", padding: "8px 16px", borderRadius: 6, border: "none" }}
            >
              SELECT
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleBack}
        style={{ width: "100%", background: "#fff", color: "#8A2BE2", padding: "12px", borderRadius: 8, border: "1px solid #8A2BE2", marginTop: 24 }}
      >
        Back
      </button>
    </div>
  );

  const renderStep3 = () => (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {renderCheckoutHeader()}
      
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Select Date & Time</h1>
      
      {selectedStore && (
        <div style={{ background: "#f8f9fa", padding: 16, borderRadius: 8, marginBottom: 24 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 8 }}>Collect from:</h3>
          <p>{selectedStore.name}</p>
          <p style={{ color: "#666" }}>{selectedStore.address}</p>
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Delivery date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 16 }}
        />
        
        <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Delivery time</label>
        <select
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
        >
          <option value="">Select a time</option>
          {timeSlots.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={handleBack}
          style={{ flex: 1, background: "#fff", color: "#8A2BE2", padding: "12px", borderRadius: 8, border: "1px solid #8A2BE2" }}
        >
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedDate || !selectedTime}
          style={{ flex: 1, background: "#8A2BE2", color: "#fff", padding: "12px", borderRadius: 8, opacity: (!selectedDate || !selectedTime) ? 0.6 : 1 }}
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {renderCheckoutHeader()}
      
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Payment Method</h1>
      
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Secure payment</h3>
        <label style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === "card"}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{ marginRight: 8 }}
          />
          Credit / Debit Card
        </label>
        <label style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
          <input
            type="radio"
            name="payment"
            value="googlepay"
            checked={paymentMethod === "googlepay"}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{ marginRight: 8 }}
          />
          Google Pay
        </label>
        <label style={{ display: "flex", alignItems: "center" }}>
          <input
            type="radio"
            name="payment"
            value="applepay"
            checked={paymentMethod === "applepay"}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{ marginRight: 8 }}
          />
          Apple Pay
        </label>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={handleBack}
          style={{ flex: 1, background: "#fff", color: "#8A2BE2", padding: "12px", borderRadius: 8, border: "1px solid #8A2BE2" }}
        >
          Back
        </button>
        <button
          onClick={handleNext}
          style={{ flex: 1, background: "#8A2BE2", color: "#fff", padding: "12px", borderRadius: 8 }}
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      {renderCheckoutHeader()}
      
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Card Details</h1>
      
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Secure payment</h3>
        <label style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === "card"}
            style={{ marginRight: 8 }}
          />
          Credit / Debit Card
        </label>
        
        <div style={{ display: "grid", gap: 12 }}>
          <input
            type="text"
            placeholder="0000 0000 0000 0000"
            value={cardDetails.cardNumber}
            onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
            style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <input
              type="text"
              placeholder="MM/YY"
              value={cardDetails.expiryDate}
              onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
              style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
            />
            <input
              type="text"
              placeholder="CVV"
              value={cardDetails.cvv}
              onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
              style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
            />
          </div>
          <input
            type="text"
            placeholder="Name on card"
            value={cardDetails.nameOnCard}
            onChange={(e) => setCardDetails({ ...cardDetails, nameOnCard: e.target.value })}
            style={{ padding: "12px", border: "1px solid #ddd", borderRadius: 8 }}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={handleBack}
          style={{ flex: 1, background: "#fff", color: "#8A2BE2", padding: "12px", borderRadius: 8, border: "1px solid #8A2BE2" }}
        >
          Back
        </button>
        <button
          onClick={placeOrder}
          style={{ flex: 1, background: "#8A2BE2", color: "#fff", padding: "12px", borderRadius: 8 }}
        >
          PLACE ORDER
        </button>
      </div>
    </div>
  );

  const renderThankYou = () => (
    <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
      {renderCheckoutHeader()}
      
      <div style={{ background: "#f8f9fa", height: 200, borderRadius: 8, marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#666" }}>Image banner</span>
      </div>
      
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>Thank you for your order!</h1>
      <p style={{ fontSize: 18, color: "#666", marginBottom: 24 }}>B123-XYZ-ABC-0000</p>
      
      <p style={{ color: "#666", lineHeight: 1.6, marginBottom: 32 }}>
        You will receive a confirmation email and a text message with your order number. 
        We will also keep you provided with order updates and delivery tracking information.
      </p>
      
      <div style={{ background: "#f8f9fa", padding: 24, borderRadius: 8, marginBottom: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 16 }}>Create your account</h3>
        <input
          type="password"
          placeholder="Create password"
          style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: 8, marginBottom: 16 }}
        />
        <button
          style={{ width: "100%", background: "#8A2BE2", color: "#fff", padding: "12px", borderRadius: 8 }}
        >
          CREATE ACCOUNT
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "16px" }}>
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}
      {step === 5 && renderStep5()}
      {step === 6 && renderThankYou()}
    </div>
  );
}


