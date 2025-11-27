import React, { useState, useEffect } from 'react';
import ConnectWallet from './ConnectWallet';
import './PairSelector.css';
import btcIcon from '../assets/btc.svg';

const PairSelector = ({ pair, leverage }) => {
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  useEffect(() => {
    const checkWalletStatus = () => {
      const connected = localStorage.getItem('walletConnected') === 'true';
      setIsWalletConnected(connected);
    };

    checkWalletStatus();

    window.addEventListener('storage', checkWalletStatus);
    
    const interval = setInterval(checkWalletStatus, 100);

    return () => {
      window.removeEventListener('storage', checkWalletStatus);
      clearInterval(interval);
    };
  }, []);

  const handleConnect = () => {
    const mockAddress = '0xAbC1234567890DeF';
    localStorage.setItem('walletAddress', mockAddress);
    localStorage.setItem('walletConnected', 'true');
    setIsWalletConnected(true);
  };

  const handleDisconnect = () => {
    localStorage.removeItem('walletAddress');
    localStorage.removeItem('walletConnected');
    setIsWalletConnected(false);
  };

  return (
    <div className="pair-selector">
      <div className="pair-info-section">
        <button className="pair-dropdown-btn">
          <img src={btcIcon} alt="dropdown" width={12} height={12} />
        </button>
        <div className="pair-details">
          <span className="pair-name">{pair}</span>
          <span className="pair-leverage">{leverage}</span>
        </div>
      </div>
      
      <div className="wallet-section">
        <ConnectWallet 
          isConnected={isWalletConnected}
          onConnect={handleConnect}
          onDisconnect={handleDisconnect}
        />
      </div>
    </div>
  );
};

export default PairSelector;
