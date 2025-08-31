import React from "react";
import axios from "axios";

export default function PaymentPage() {
  const handlePayment = async () => {
    const res = await axios.post("http://localhost:5000/api/payments/create-checkout-session", {
      products: [
        { name: "T-Shirt", price: 299, quantity: 2 },
        { name: "Jeans", price: 599, quantity: 1 }
      ]
    });

    window.location.href = res.data.url; // redirect to Stripe payment
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment Page</h2>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}  