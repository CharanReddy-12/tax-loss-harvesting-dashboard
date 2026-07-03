import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__left">
        <div className="header__logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 17L9 11L13 15L21 7"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 7H21V13"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h1 className="header__title">Tax Loss Harvesting</h1>
          <p className="header__subtitle">
            Select holdings to offset gains and lower your tax bill
          </p>
        </div>
      </div>

      <div className="header__right">
        <span className="header__live-dot" aria-hidden="true" />
        Live prices
      </div>
    </header>
  );
}

export default Header;
