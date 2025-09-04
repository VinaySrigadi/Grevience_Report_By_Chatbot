import React from 'react';
import Header from '../Layout/Header';
import ComplaintDetails from './ComplaintDetails';
import ChatInterface from './ChatInterface';

const GrievanceDetail = ({ grievance, currentUser, onBack, onLogout, onUpdate }) => {
  const handleStatusUpdate = (newStatus) => {
    const updatedGrievance = { ...grievance, status: newStatus };
    onUpdate(updatedGrievance);
  };

  const handleSendMessage = (message) => {
    const newMessage = {
      sender: 'official',
      text: message,
      time: new Date().toLocaleString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updatedGrievance = {
      ...grievance,
      messages: [...grievance.messages, newMessage]
    };

    onUpdate(updatedGrievance);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Grievance Details"
        currentUser={currentUser}
        onLogout={onLogout}
        showBackButton={true}
        onBack={onBack}
      />

      <div className="flex h-[calc(100vh-80px)]">
        <ComplaintDetails 
          grievance={grievance}
          onStatusUpdate={handleStatusUpdate}
        />
        <ChatInterface 
          grievance={grievance}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
};

export default GrievanceDetail;