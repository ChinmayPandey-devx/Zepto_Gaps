import React, { useState } from 'react';
import PriceTransparency from './components/PriceTransparency';
import QualityGuard from './components/QualityGuard';
import { ShoppingCart, ShieldCheck } from 'lucide-react';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('price'); // 'price' | 'quality'
  const [isProposed, setIsProposed] = useState(false); // false = Current (Before), true = Proposed (After)

  return (
    <div className="app-wrapper">
      {activeTab === 'quality' && isProposed === true && window.innerWidth > 768 ? (
        // Desktop Ops View Mode (for sub-tab Ops Dashboard we need full width, handled in QualityGuard)
        // But for simplicity, we pass props and let QualityGuard decide the layout.
        // Wait, the prompt says "Ops dashboard renders full width". We can toggle phone-frame based on internal state of QualityGuard. 
        // We'll lift the state or handle it via a context, or simply conditionally apply the phone-frame class.
        // Let's lift `isOpsView` to App if needed, or pass a callback.
        // For now, let's just make the phone-frame class dynamic based on a state.
        null
      ) : null}
      <AppContent activeTab={activeTab} setActiveTab={setActiveTab} isProposed={isProposed} setIsProposed={setIsProposed} />
    </div>
  );
}

function AppContent({ activeTab, setActiveTab, isProposed, setIsProposed }) {
  const [isOpsView, setIsOpsView] = useState(false);

  const isFullWidth = activeTab === 'quality' && isOpsView;

  return (
    <div className={isFullWidth ? "ops-dashboard" : "phone-frame"}>
      {/* Global Header Toggle */}
      {!isFullWidth && (
        <div className="global-header">
          <div className="toggle-container" onClick={() => setIsProposed(!isProposed)}>
            <span className={`toggle-label ${!isProposed ? 'active-red' : ''}`}>Current</span>
            <div className={`toggle-switch ${isProposed ? 'proposed' : 'current'}`}>
              <div className="toggle-knob"></div>
            </div>
            <span className={`toggle-label ${isProposed ? 'active-green' : ''}`}>Proposed</span>
          </div>
        </div>
      )}

      {isFullWidth && (
        <div className="global-header ops-header" style={{ justifyContent: 'space-between' }}>
          <h2>Quality Guard — Dark Store Dashboard</h2>
          <div className="toggle-container" onClick={() => setIsProposed(!isProposed)}>
            <span className={`toggle-label ${!isProposed ? 'active-red' : ''}`}>Current</span>
            <div className={`toggle-switch ${isProposed ? 'proposed' : 'current'}`}>
              <div className="toggle-knob"></div>
            </div>
            <span className={`toggle-label ${isProposed ? 'active-green' : ''}`}>Proposed</span>
          </div>
        </div>
      )}

      <div className="content-area">
        {activeTab === 'price' && <PriceTransparency isProposed={isProposed} />}
        {activeTab === 'quality' && (
          <QualityGuard 
            isProposed={isProposed} 
            isOpsView={isOpsView} 
            setIsOpsView={setIsOpsView} 
          />
        )}
      </div>

      {!isFullWidth && (
        <div className="bottom-nav">
          <div 
            className={`nav-item ${activeTab === 'price' ? 'active' : ''}`}
            onClick={() => setActiveTab('price')}
          >
            <ShoppingCart size={24} />
            <span>Price</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'quality' ? 'active' : ''}`}
            onClick={() => setActiveTab('quality')}
          >
            <ShieldCheck size={24} />
            <span>Quality</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
