import React, { useState } from "react";
import './Checkout.css'
import { useNavigate } from "react-router";
const Checkout = () => {
  const [address, setAddress] = useState({
    street: "",
    houseNo: "",
    city: "",
    pinCode: "",
    district: "",
    state: "",
  });


  const [paymentMethod, setPaymentMethod] = useState("upi");
  const navigate = useNavigate();


  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Address:", address);
    console.log("Payment Method:", paymentMethod);

    if (paymentMethod === "paypal") {
      navigate("/paypal-payment")

    } else {
      alert("Proceeding with UPI Payment (demo)");
    }
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <h3>Shipping Address</h3>
        <input type="text" name="street" placeholder="Street" value={address.street} onChange={handleChange} required />
        <input type="text" name="houseNo" placeholder="House No." value={address.houseNo} onChange={handleChange} required />
        <input type="text" name="city" placeholder="City" value={address.city} onChange={handleChange} required />
        <input type="text" name="pinCode" placeholder="Pin Code" value={address.pinCode} onChange={handleChange} required />
        <input type="text" name="district" placeholder="District" value={address.district} onChange={handleChange} required />
        <input type="text" name="state" placeholder="State" value={address.state} onChange={handleChange} required />

        <h3>Payment Method</h3>
        <label>
          <input type="radio" name="payment" value="upi" checked={paymentMethod === "upi"} onChange={(e) => setPaymentMethod(e.target.value)} />
          UPI Payment
        </label>
        <label>
          <input type="radio" name="payment" value="paypal" checked={paymentMethod === "paypal"} onChange={(e) => setPaymentMethod(e.target.value)} />
          PayPal
        </label>

        <button type="submit">Proceed to Payment</button>
      </form>
    </div>
  );
};

export default Checkout;
