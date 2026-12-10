import React from 'react';

function Card({ title, subtitle, description, badge, buttonText, onAction }) {
  return (
    <div className="card">
      <div className="card-header">
        {badge && <span className="badge">{badge}</span>}
        <h3 className="card-title">{title}</h3>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </div>
      {description && <p className="card-desc">{description}</p>}
      {onAction && (
        <button className="btn btn-primary" onClick={onAction}>
          {buttonText || 'View Details'}
        </button>
      )}
    </div>
  );
}

export default Card;
