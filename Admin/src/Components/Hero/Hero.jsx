import React from 'react';
import "./Hero.css";
import CountUp from "react-countup";
export default function Hero({ title, value, icon,unit }) {
  return (
    <div className="hero-card">
      
      <div className="hero-content">
        <p className="hero-title">{title}</p>
        <h2 className="hero-value">{unit && unit} {<CountUp end={value}  separator=","/>}</h2>
      </div>

      <div className="hero-icon-box">
        <span className="material-symbols-outlined">{icon}</span>
      </div>

    </div>
  );
}
