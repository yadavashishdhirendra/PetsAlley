import React from 'react';
import '../../Pages/Home/Style/style.css';

const Topheader = ({ title }) => {
  return (
    <div className="top_left">
      <h3>{title}</h3>
    </div>
  );
};

export default Topheader;
