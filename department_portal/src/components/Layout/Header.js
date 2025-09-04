import React from 'react';

const Header = ({ title, subtitle, currentUser, onLogout, showBackButton, onBack }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            {showBackButton && (
              <button
                onClick={onBack}
                className="text-indigo-600 hover:text-indigo-800 font-medium mb-2"
              >
                ← Back to Dashboard
              </button>
            )}
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">{currentUser.department}</p>
            <button
              onClick={onLogout}
              className="text-sm text-red-600 hover:text-red-800 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;