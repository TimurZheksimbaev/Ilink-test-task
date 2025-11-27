import React from 'react';
import './Header.css';
import arrowIcon from '../assets/arrow.svg';
import crossIcon from '../assets/cross.svg';
import menuIcon from '../assets/menu.svg';

const Header = () => {
  return (
    <div className="header">
      <div className="header-navigation">
        <div className="header-left">
          <button className="nav-back-btn">
            <img  src={menuIcon} alt="menu" width={10} height={10} />
          </button>
          <div className="nav-forward">
            <img src={arrowIcon} alt="cross" width={10} height={10} />
          </div>
        </div>
        
        <div className="header-center">
          <span className="mini-app-title">Mini App</span>
        </div>
        
        <div className="header-right">
            <button className="close-btn">
              <img src={crossIcon} alt="cross" width={15} height={15} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
