import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertTriangle, Upload, Camera, Clock, Check, ChevronDown, Activity, AlertCircle, TrendingDown } from 'lucide-react';
import './QualityGuard.css';

const MOCK_ITEMS = [
  { id: 1, name: 'Amul Full Cream Milk 500ml', price: 32, qty: 2, image: '🥛', flagged: true },
  { id: 2, name: 'Fortune Sunflower Oil 1L', price: 145, qty: 1, image: '🛢️', flagged: false },
  { id: 3, name: 'Britannia Good Day Cookies', price: 40, qty: 3, image: '🍪', flagged: false },
  { id: 4, name: 'Lay\'s Classic Salted 26g', price: 20, qty: 2, image: '🥔', flagged: false }
];

export default function QualityGuard({ isProposed, isOpsView, setIsOpsView }) {
  // Use state lifted via props if needed, but here we just handle internal tabs
  
  // Set global width context in App based on isOpsView
  useEffect(() => {
    setIsOpsView(isOpsView);
  }, [isOpsView, setIsOpsView]);

  return (
    <div className="qg-container">
      {/* Sub-tabs */}
      <div className="qg-tabs">
        <div 
          className={`qg-tab ${!isOpsView ? 'active' : ''}`}
          onClick={() => setIsOpsView(false)}
        >
          📱 User View
        </div>
        <div 
          className={`qg-tab ${isOpsView ? 'active' : ''}`}
          onClick={() => setIsOpsView(true)}
        >
          🖥️ Ops View
        </div>
      </div>

      {isOpsView ? (
        <OpsDashboard isProposed={isProposed} />
      ) : (
        <UserView isProposed={isProposed} />
      )}
    </div>
  );
}

function UserView({ isProposed }) {
  const [reportStep, setReportStep] = useState(0); // 0: Main, 1: Item, 2: Issue, 3: Photo, 4: Resolution
  const [selectedItem, setSelectedItem] = useState(null);
  const [issueType, setIssueType] = useState('');

  const resetFlow = () => {
    setReportStep(0);
    setSelectedItem(null);
    setIssueType('');
  };

  return (
    <div className="user-view">
      <div className={`experience-label ${isProposed ? 'proposed' : 'current'}`}>
        {isProposed ? "✅ Proposed Experience — Instant refunds & tracking" : "⚠️ Current Experience — Support emails & dead ends"}
      </div>

      {reportStep === 0 && (
        <div className="delivery-success fade-enter-active">
          <CheckCircle size={64} color="var(--success)" className="mb-4 success-icon" />
          <h2 className="mb-2">Order Delivered!</h2>
          <p className="text-muted mb-6">4 items • ₹374 • Delivered in 9 mins</p>
          
          <div className="feedback-box">
            <p className="mb-4 font-bold">How was your order quality?</p>
            <div className="flex-col gap-3">
              <button className="btn-outline">😊 All Good</button>
              <button className="btn-primary" onClick={() => setReportStep(1)}>
                ⚠️ Report an Issue
              </button>
            </div>
          </div>
        </div>
      )}

      {reportStep > 0 && (
        <div className="bottom-sheet-backdrop" onClick={resetFlow}>
          <div className="bottom-sheet" onClick={e => e.stopPropagation()}>
            
            {reportStep === 1 && (
              <div className="step-content fade-enter-active">
                <h3>Select item with issue</h3>
                <div className="item-select-list mt-4">
                  {MOCK_ITEMS.map(item => (
                    <div 
                      key={item.id} 
                      className={`item-select-card ${selectedItem?.id === item.id ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedItem(item);
                        setTimeout(() => setReportStep(2), 300);
                      }}
                    >
                      <div className="item-img">{item.image}</div>
                      <div className="item-name flex-1">{item.name}</div>
                      <div className={`checkbox ${selectedItem?.id === item.id ? 'checked' : ''}`}></div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reportStep === 2 && (
              <div className="step-content fade-enter-active">
                <h3>What's wrong with {selectedItem.name}?</h3>
                <div className="chip-list mt-4">
                  {['🕐 Expired / Near Expiry', '💔 Damaged / Leaking', '❌ Wrong Item Delivered', '📦 Missing Item'].map(issue => (
                    <div 
                      key={issue} 
                      className="chip"
                      onClick={() => {
                        setIssueType(issue);
                        setTimeout(() => setReportStep(3), 300);
                      }}
                    >
                      {issue}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reportStep === 3 && (
              <div className="step-content fade-enter-active">
                <h3>Add a photo</h3>
                <p className="text-muted text-sm mb-4">Optional but speeds up resolution</p>
                <div className="upload-box mb-4">
                  <div className="flex-center text-muted mb-2"><Camera size={24} /></div>
                  <div>📷 Add a photo</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-outline flex-1" onClick={() => setReportStep(4)}>Skip</button>
                  <button className="btn-primary flex-1" onClick={() => setReportStep(4)}>Submit</button>
                </div>
              </div>
            )}

            {reportStep === 4 && (
              <div className="step-content fade-enter-active">
                {!isProposed ? (
                  // Current Flow (Before)
                  <div className="resolution-dead-end text-center">
                    <AlertTriangle size={48} color="var(--warning)" className="mx-auto mb-4" />
                    <h3 className="mb-2">Contact Support</h3>
                    <p className="text-muted mb-6 text-sm">Please write an email to support@zeptonow.com with your order details and images.</p>
                    <button className="btn-primary" onClick={resetFlow}>Open Email App</button>
                  </div>
                ) : (
                  // Proposed Flow (After)
                  <div className="resolution-success">
                    {selectedItem?.flagged && (issueType.includes('Expired') || issueType.includes('Damaged')) ? (
                      <>
                        <div className="magenta-banner mb-4">
                          ⚡ Instant Refund Available
                        </div>
                        <p className="mb-6 text-sm">This item has been flagged for quality issues. Your refund of ₹{selectedItem.price} has been auto-approved.</p>
                        
                        <div className="tracker">
                          <div className="track-step active">
                            <div className="dot"><Check size={12}/></div>
                            <span>Approved</span>
                          </div>
                          <div className="track-line active"></div>
                          <div className="track-step active-pulse">
                            <div className="dot"></div>
                            <span>Processing</span>
                          </div>
                          <div className="track-line"></div>
                          <div className="track-step">
                            <div className="dot"></div>
                            <span>Credited (2-4h)</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-center mb-6">
                          <CheckCircle size={48} color="var(--success)" className="mx-auto mb-4" />
                          <h3 className="mb-2">Complaint Submitted</h3>
                          <p className="text-muted text-sm">Ticket #ZQ2847 created successfully.</p>
                        </div>
                        <div className="sla-bar">
                          <div className="sla-progress"></div>
                        </div>
                        <p className="text-center text-xs text-muted mt-2">72-hour resolution SLA</p>
                      </>
                    )}
                    <button className="btn-primary mt-6" onClick={resetFlow}>Done</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function OpsDashboard({ isProposed }) {
  const [showModal, setShowModal] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [feedItems, setFeedItems] = useState([
    { id: 1, text: "₹20 refunded to Ananya K. — Lay's — Wrong Item — 12 mins ago" },
    { id: 2, text: "₹145 refunded to Rahul M. — Fortune Oil — Damaged — 5 mins ago" },
    { id: 3, text: "₹32 refunded to Priya S. — Amul Milk — Expired — 2 mins ago" },
  ]);

  useEffect(() => {
    if (!isProposed) return;
    const interval = setInterval(() => {
      const names = ["Amit P.", "Neha R.", "Vikram S.", "Pooja D."];
      const items = ["Amul Milk", "Britannia Bread", "Red Bull"];
      const issues = ["Expired", "Damaged"];
      const newFeed = `₹${Math.floor(Math.random()*50)+20} refunded to ${names[Math.floor(Math.random()*names.length)]} — ${items[Math.floor(Math.random()*items.length)]} — ${issues[Math.floor(Math.random()*issues.length)]} — Just now`;
      
      setFeedItems(prev => [{id: Date.now(), text: newFeed}, ...prev].slice(0, 8));
    }, 4000);
    return () => clearInterval(interval);
  }, [isProposed]);

  const handleActionClick = (item) => {
    if (item.action === 'Pull from Shelf') {
      setModalItem(item);
      setShowModal(true);
    }
  };

  const TABLE_DATA = [
    { name: 'Amul Full Cream Milk 500ml', cat: 'Dairy', rate: '8.4%', flags: 12, risk: 'High', action: 'Pull from Shelf' },
    { name: 'Mother Dairy Curd 400g', cat: 'Dairy', rate: '6.1%', flags: 8, risk: 'High', action: 'Pull from Shelf' },
    { name: 'Britannia Bread', cat: 'Bakery', rate: '4.2%', flags: 5, risk: 'Medium', action: 'Flag for Review' },
    { name: 'Red Bull 250ml', cat: 'Beverages', rate: '2.3%', flags: 2, risk: 'Medium', action: 'Flag for Review' },
    { name: 'Lay\'s Classic 26g', cat: 'Snacks', rate: '1.1%', flags: 1, risk: 'Low', action: 'Monitor' },
    { name: 'Fortune Oil 1L', cat: 'Staples', rate: '0.8%', flags: 0, risk: 'Low', action: 'Monitor' },
  ];

  if (!isProposed) {
    return (
      <div className="ops-view fade-enter-active">
        <div className="dashboard-header mb-6">
          <h2 className="text-xl font-bold">Support Tickets (Andheri West)</h2>
        </div>
        <div className="plain-ticket-list">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="ticket-row">
              <div>Ticket #ZQ{2840 + i}</div>
              <div>Customer reported issue</div>
              <div className="status-badge pending">Pending</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="ops-view fade-enter-active">
      {/* Main Dashboard Layout */}
      <div className="dashboard-grid">
        <div className="main-content">
          <div className="dashboard-header flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Store Intelligence</h2>
            <div className="store-selector">
              Andheri West <ChevronDown size={16} className="ml-2" />
            </div>
          </div>

          <div className="kpi-cards grid-4 mb-6">
            <div className="kpi-card">
              <div className="text-muted text-sm mb-1">Total SKUs Monitored</div>
              <div className="text-2xl font-bold">1,247</div>
            </div>
            <div className="kpi-card risk-bg">
              <div className="text-muted text-sm mb-1">High Risk SKUs</div>
              <div className="text-2xl font-bold text-danger">23</div>
            </div>
            <div className="kpi-card">
              <div className="text-muted text-sm mb-1">Auto-Refunds Today</div>
              <div className="text-2xl font-bold">47</div>
            </div>
            <div className="kpi-card">
              <div className="text-muted text-sm mb-1">Return Rate</div>
              <div className="text-2xl font-bold flex items-center">
                3.2% <span className="trend-green ml-2 flex items-center text-sm"><TrendingDown size={14}/> 0.4%</span>
              </div>
            </div>
          </div>

          <div className="table-container">
            <h3 className="mb-4 font-bold text-lg">SKU Risk Analysis</h3>
            <table className="risk-table">
              <thead>
                <tr>
                  <th>SKU Name</th>
                  <th>Category</th>
                  <th>Return Rate</th>
                  <th>Expiry Flags (Week)</th>
                  <th>Risk Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_DATA.map((row, idx) => (
                  <tr key={idx} className="hover-highlight">
                    <td className="font-medium">{row.name}</td>
                    <td className="text-muted">{row.cat}</td>
                    <td>{row.rate}</td>
                    <td>{row.flags}</td>
                    <td>
                      <span className={`risk-badge ${row.risk.toLowerCase()}`}>
                        {row.risk === 'High' ? '🔴' : row.risk === 'Medium' ? '🟡' : '🟢'} {row.risk}
                      </span>
                    </td>
                    <td>
                      <button 
                        className={`action-btn ${row.action.includes('Pull') ? 'btn-danger' : 'btn-outline-sm'}`}
                        onClick={() => handleActionClick(row)}
                      >
                        {row.action}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="side-panel">
          <h3 className="mb-4 font-bold text-lg flex items-center gap-2">
            <Activity size={18} color="var(--success)"/> Live Auto-Refund Feed
          </h3>
          <div className="feed-list">
            {feedItems.map((item, idx) => (
              <div key={item.id} className="feed-item fade-enter-active">
                <CheckCircle size={16} color="var(--success)" className="shrink-0 mt-1" />
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <AlertCircle size={48} color="var(--danger)" className="mx-auto mb-4" />
            <h3 className="text-center mb-2">Confirm Action</h3>
            <p className="text-center text-muted mb-6">
              Are you sure you want to mark <strong>{modalItem?.name}</strong> as unavailable in Andheri West store? This will remove it from the app until restocked.
            </p>
            <div className="flex gap-4">
              <button className="btn-outline flex-1" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary bg-danger flex-1" onClick={() => setShowModal(false)}>Confirm Pull</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
