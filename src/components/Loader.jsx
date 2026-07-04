import React from "react";
import "./Loader.css";

function Loader({ label = "Loading your portfolio..." }) {
  return (
    <div className="loader">
      <span className="loader__spinner" aria-hidden="true" />
      <p className="loader__label">{label}</p>
    </div>
  );
}

export default Loader;
