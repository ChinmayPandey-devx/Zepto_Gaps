import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, Info, Plus } from 'lucide-react';
import './PriceTransparency.css';

const initialItems = [
  { id: 1, name: 'Amul Full Cream Milk 500ml', price: 32, qty: 2, image: '🥛' },
  { id: 2, name: 'Fortune Sunflower Oil 1L', price: 145, qty: 1, image: '🛢️' },
  { id: 3, name: 'Britannia Good Day Cookies', price: 40, qty: 3, image: '🍪' },
  { id: 4, name: 'Lay\'s Classic Salted 26g', price: 20, qty: 2, image: '🥔' }
];

export default function PriceTransparency({ isProposed }) {
  const [items, setItems] = useState(initialItems);
  const [showDispute, setShowDispute] = useState(false);
  const [toast, setToast] = useState(false);
  const [disputeItem, setDisputeItem] = useState(null);

  // Calculate totals
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  
  // Dynamic small cart logic
  const smallCartThreshold = 399; // just an example threshold
  const amountToWaive = smallCartThreshold > subtotal ? smallCartThreshold - subtotal : 0;
  const smallCartFee = amountToWaive > 0 ? 18 : 0;

  const platformFee = 5;
  const handlingFee = 9;
  const rainSurcharge = 15;
  const feesTotal = platformFee + handlingFee + rainSurcharge + smallCartFee;
  const total = subtotal + feesTotal;

  const handleQty = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const submitDispute = () => {
    setShowDispute(false);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <div className="pt-container">
      {/* State Label */}
      <div className={`experience-label ${isProposed ? 'proposed' : 'current'}`}>
        {isProposed ? "✅ Proposed Experience — Full transparency before payment" : "⚠️ Current Experience — Fees hidden until payment"}
      </div>

      {/* Header */}
      <div className="pt-header">
        <ArrowLeft size={24} color="var(--text-main)" />
        <h1 className="pt-title">Your Cart</h1>
        <div className="zepto-logo">Zepto</div>
      </div>

      {/* Cart Items */}
      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-img">{item.image}</div>
            <div className="item-details">
              <div className="item-name">{item.name}</div>
              <div className="item-price">₹{item.price}</div>
            </div>
            <div className="qty-stepper">
              <button onClick={() => handleQty(item.id, -1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => handleQty(item.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      {/* Nudge Banner (Proposed) */}
      {isProposed && amountToWaive > 0 && (
        <div className="nudge-banner fade-enter-active">
          <div className="nudge-text">
            💡 Add ₹{amountToWaive} more to remove the ₹18 small cart fee
          </div>
          <button className="nudge-btn">Add Items</button>
        </div>
      )}

      {/* Fee Breakdown */}
      <div className="fee-section">
        <div className="fee-row-main">
          <span>Fees & Charges</span>
          <span className="fee-total-main">
            ₹{feesTotal} {isProposed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </div>
        
        {/* Expanded Fees in Proposed Mode */}
        <div className={`fee-breakdown ${isProposed ? 'expanded' : 'collapsed'}`}>
          <div className="fee-row">
            <span>Platform Fee</span>
            <span>₹{platformFee}</span>
          </div>
          <div className="fee-row">
            <span>Handling Fee</span>
            <span>₹{handlingFee}</span>
          </div>
          <div className="fee-row tooltip-parent">
            <span className="flex-center">Rain Surcharge <Info size={14} className="ml-1" /></span>
            <span>₹{rainSurcharge}</span>
            <div className="tooltip">Applied during bad weather conditions</div>
          </div>
          <div className="fee-row tooltip-parent">
            <span className="flex-center">Small Cart Fee <Info size={14} className="ml-1" /></span>
            <span>₹{smallCartFee}</span>
            <div className="tooltip">Add ₹{amountToWaive > 0 ? amountToWaive : 0} more to waive this</div>
          </div>
          <div className="fee-row">
            <span>Delivery Fee</span>
            <span><span className="strikethrough">₹25</span> <span className="free-text">Waived</span></span>
          </div>
          
          <div className="dispute-link" onClick={() => setShowDispute(true)}>
            Dispute a Charge
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="spacer"></div>

      {/* Bottom Pay Button */}
      <div className="pay-section">
        <button className="btn-primary">
          Proceed to Pay ₹{total}
        </button>
      </div>

      {/* Dispute Bottom Sheet */}
      {showDispute && (
        <div className="bottom-sheet-backdrop" onClick={(e) => { if (e.target === e.currentTarget) setShowDispute(false); }}>
          <div className="bottom-sheet">
            <h3>Which charge looks wrong?</h3>
            <div className="chip-list">
              {['Rain Surcharge', 'Handling Fee', 'Platform Fee', 'Small Cart Fee'].map(fee => (
                <div 
                  key={fee} 
                  className={`chip ${disputeItem === fee ? 'active' : ''}`}
                  onClick={() => setDisputeItem(fee)}
                >
                  {fee}
                </div>
              ))}
            </div>
            <textarea className="reason-input" placeholder="Tell us why..."></textarea>
            <button className="btn-primary mt-4" onClick={submitDispute}>Submit Dispute</button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="toast-container">
          <span>✅ Dispute submitted. We'll review within 2 hours and credit your account if valid.</span>
        </div>
      )}
    </div>
  );
}
