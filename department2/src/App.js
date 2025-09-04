import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import GrievanceDetail from './components/GrievanceDetail';
import Header from './components/Header';
import { mockGrievances, mockUsers } from './data/mockData';

function App() {
  const [user, setUser] = useState(null);
  const [grievances, setGrievances] = useState(mockGrievances);

  useEffect(() => {
    const savedUser = localStorage.getItem('departmentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (username, password) => {
    const foundUser = mockUsers.find(u => u.username === username && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('departmentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('departmentUser');
  };

  const updateGrievanceStatus = (grievanceId, newStatus) => {
    setGrievances(prev => prev.map(g => 
      g.id === grievanceId ? { ...g, status: newStatus } : g
    ));
  };

  const addChatMessage = (grievanceId, message, sender) => {
    setGrievances(prev => prev.map(g => 
      g.id === grievanceId 
        ? { 
            ...g, 
            chatMessages: [...g.chatMessages, {
              id: Date.now(),
              message,
              sender,
              timestamp: new Date().toISOString()
            }]
          }
        : g
    ));
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="App">
        <Header user={user} onLogout={handleLogout} />
        <div className="container">
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  grievances={grievances.filter(g => g.department === user.department)} 
                />
              } 
            />
            <Route 
              path="/grievance/:id" 
              element={
                <GrievanceDetail 
                  grievances={grievances}
                  onUpdateStatus={updateGrievanceStatus}
                  onAddMessage={addChatMessage}
                  user={user}
                />
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
