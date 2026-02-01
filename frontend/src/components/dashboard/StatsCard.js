import React from 'react';

const StatsCard = ({ title, value, icon, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-primary text-white',
    success: 'bg-success text-white',
    warning: 'bg-warning text-dark',
    danger: 'bg-danger text-white',
    info: 'bg-info text-white'
  };

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className={`card-body ${colorClasses[color]} rounded-3`}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="card-title mb-1 fw-bold">{value}</h4>
            <p className="card-text mb-0 opacity-90">{title}</p>
          </div>
          <div className="display-6 opacity-75">
            <i className={`bi ${icon}`}></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;