import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [productType, setProductType] = useState("CNC"); // "CNC" (Longterm -> Holdings) or "MIS" (Intraday -> Positions)
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = async (e) => {
    e.preventDefault();

    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    if (qty <= 0 || price <= 0) {
      alert("Please enter a quantity and price greater than 0.");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/newOrder`,
        {
          name: uid,
          qty,
          price,
          mode: "BUY",
          product: productType,
        },
        { withCredentials: true }
      );

      generalContext.triggerRefresh();
      generalContext.closeBuyWindow();
    } catch (err) {
      console.error("Error placing buy order:", err);
      alert(err.response?.data?.message || "Failed to place buy order.");
    }
  };

  const handleCancelClick = (e) => {
    e.preventDefault();
    generalContext.closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div
          className="product-toggle"
          style={{
            display: "flex",
            gap: "28px",
            marginBottom: "14px",
            fontSize: "13px",
          }}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="productType"
              value="MIS"
              checked={productType === "MIS"}
              onChange={(e) => setProductType(e.target.value)}
            />
            <span>
              Intraday <small style={{ color: "#9b9b9b" }}>MIS</small>
            </span>
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="productType"
              value="CNC"
              checked={productType === "CNC"}
              onChange={(e) => setProductType(e.target.value)}
            />
            <span>
              Longterm <small style={{ color: "#9b9b9b" }}>CNC</small>
            </span>
          </label>
        </div>

        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <a href="#buy" className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </a>
          <a href="#cancel" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </a>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;