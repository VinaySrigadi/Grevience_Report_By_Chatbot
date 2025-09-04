import React from 'react';

const Header = ({ user, onLogout }) => {
  return (
    <div className="header">
      <div className="container">
        <div className="nav">
          <div>
            <h1>Department Grievance Portal</h1>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: 0.8 }}>
              {user.department} Department - Welcome, {user.name}
            </p>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
