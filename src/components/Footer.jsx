import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';
import tradeIcon from '../assets/trade.svg';
import positionsIcon from '../assets/positions.svg';
import rewardsIcon from '../assets/rewards.svg';
import profileIcon from '../assets/profile.svg';

const Footer = () => {

  return (
    <div className="footer">
      <div className="footer-nav">
        <div className="nav-item">
          <div className="nav-icon"><img src={tradeIcon} alt="trade" width={20} height={20} /></div>
          <span className="nav-label">Trade</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon"><img src={positionsIcon} alt="positions" width={20} height={20} /></div>
          <span className="nav-label">Positions</span>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon"><img src={rewardsIcon} alt="rewards" width={20} height={20} /></div>
          <span className="nav-label">Rewards</span>
        </div>
        
        <div className="nav-item">
          <div className="nav-icon"><img src={profileIcon} alt="profile" width={20} height={20} /></div>
          <span className="nav-label">Profile</span>
        </div>
      </div>
      
      <div className="home-indicator"></div>
    </div>
  );
};

export default Footer;
