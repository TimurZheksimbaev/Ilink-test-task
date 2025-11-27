import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import PairSelector from '../components/PairSelector';
import Chart from '../components/Chart';
import Footer from '../components/Footer';
import './Home.css';

const Screen1 = () => {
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

  return (
    <div className="screen-container">
      <Header />
      
      <div className="screen-content">
        <PairSelector 
          pair={"BTCDEGEN/USDC"}
          leverage={"100x"}
        />
        
        <Chart />
      </div>
      
      <Footer showActionButtons={!isWalletConnected} />
    </div>
  );
};

export default Screen1;
