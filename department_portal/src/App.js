import React, { useState } from 'react';
import LoginForm from './components/Auth/LoginForm';
import GrievanceDashboard from './components/Dashboard/GrievanceDashboard';
import GrievanceDetail from './components/GrievanceDetail/GrievanceDetail';
import { users } from './data/users';
import { grievances as initialGrievances } from './data/grievances';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [grievances, setGrievances] = useState(initialGrievances);

  const handleLogin = (username, password) => {
    if (users[username] && users[username].password === password) {
      setCurrentUser(users[username]);
    } else {
      alert('Invalid credentials');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedGrievance(null);
  };

  const handleSelectGrievance = (grievance) => {
    setSelectedGrievance(grievance);
  };

  const handleBackToDashboard = () => {
    setSelectedGrievance(null);
  };

  const handleUpdateGrievance = (updatedGrievance) => {
    setGrievances(prev => 
      prev.map(g => g.id === updatedGrievance.id ? updatedGrievance : g)
    );
    setSelectedGrievance(updatedGrievance);
  };

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (selectedGrievance) {
    return (
      <GrievanceDetail
        grievance={selectedGrievance}
        currentUser={currentUser}
        onBack={handleBackToDashboard}
        onLogout={handleLogout}
        onUpdate={handleUpdateGrievance}
      />
    );
  }

  return (
    <GrievanceDashboard
      currentUser={currentUser}
      grievances={grievances}
      onSelectGrievance={handleSelectGrievance}
      onLogout={handleLogout}
    />
  );
}

export default App;