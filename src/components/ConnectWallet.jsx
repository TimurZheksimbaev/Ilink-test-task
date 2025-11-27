import React from 'react';
import './ConnectWallet.css';
import walletIcon from '../assets/wallet.svg';
import arrowIcon from '../assets/arrow.svg';
import usdcIcon from '../assets/usdc.svg';

const ConnectWallet = ({ isConnected, onConnect, onDisconnect }) => {
  const mockBalance = '15,000.00';

  if (isConnected) {
    return (
      <div className="balance-display">
        <img src={usdcIcon} alt="usdc" width={12} height={12} />
        <span className="balance-amount">{mockBalance}</span>
        <button className="balance-dropdown-btn" onClick={onDisconnect}>
          <img src={arrowIcon} alt="dropdown" width={10} height={10} />
        </button>
        <div className="wallet-icon-wrapper">
          <img className='wallet-icon' src={walletIcon} alt="wallet" width={16} height={15} />
        </div>
      </div>
    );
  }

  return (
    <div className="connect-wallet-container">
      <button className="connect-wallet-btn" onClick={onConnect}>
        Connect Wallet
      </button>
    </div>
  );
};

export default ConnectWallet;
