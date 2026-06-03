"use client";

import { useState } from "react";

export default function PayForm({ products }) {
  const availableProducts = products.filter((product) => !product.comingSoon);
  const [productId, setProductId] = useState(availableProducts[0]?.id || "");
  const [buyerName, setBuyerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Group Payout");
  const [verificationCode, setVerificationCode] = useState("");
  const [status, setStatus] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    setDownloadUrl("");

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          buyerName,
          paymentMethod,
          verificationCode
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(data.message || "Verification failed.");
        return;
      }

      setStatus(data.message || "Payment verified.");
      setDownloadUrl(data.downloadUrl);
    } catch {
      setStatus("Could not contact the verification server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="product">Product</label>
        <select id="product" value={productId} onChange={(event) => setProductId(event.target.value)}>
          {availableProducts.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name} - {product.price}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="buyer">Roblox / Discord name</label>
        <input
          id="buyer"
          value={buyerName}
          onChange={(event) => setBuyerName(event.target.value)}
          placeholder="Your name"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="method">Payment method</label>
        <select id="method" value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
          <option>Group Payout</option>
          <option>Gamepass / Shirt (+30%)</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="code">Payment verification code</label>
        <input
          id="code"
          value={verificationCode}
          onChange={(event) => setVerificationCode(event.target.value)}
          placeholder="Enter the code seller gave you"
          required
        />
      </div>

      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? "Verifying..." : "Verify Payment"}
      </button>

      {status ? <p className={`status ${downloadUrl ? "success" : "error"}`}>{status}</p> : null}

      {downloadUrl ? (
        <a className="btn btn-secondary" href={downloadUrl}>
          Get RBXM File
        </a>
      ) : null}
    </form>
  );
}

