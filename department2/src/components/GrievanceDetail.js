import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const GrievanceDetail = ({ grievances, onUpdateStatus, onAddMessage, user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const messagesEndRef = useRef(null);

  const grievance = grievances.find(g => g.id === id);

  useEffect(() => {
    scrollToBottom();
  }, [grievance?.chatMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!grievance) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <h2>Grievance Not Found</h2>
        <p>The requested grievance could not be found.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleStatusUpdate = async (newStatus) => {
    setIsUpdatingStatus(true);
    
    // Simulate API call
    setTimeout(() => {
      onUpdateStatus(grievance.id, newStatus);
      
      // Auto-send status update message
      const statusMessage = `Status updated to: ${newStatus}`;
      onAddMessage(grievance.id, statusMessage, 'official');
      
      setIsUpdatingStatus(false);
    }, 500);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onAddMessage(grievance.id, newMessage.trim(), 'official');
      setNewMessage('');
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'New':
        return 'status-badge status-new';
      case 'In-Progress':
        return 'status-badge status-in-progress';
      case 'Resolved':
        return 'status-badge status-resolved';
      default:
        return 'status-badge';
    }
  };

  const getNextStatusOptions = (currentStatus) => {
    switch (currentStatus) {
      case 'New':
        return ['In-Progress', 'Resolved'];
      case 'In-Progress':
        return ['Resolved'];
      case 'Resolved':
        return [];
      default:
        return [];
    }
  };

  const nextStatusOptions = getNextStatusOptions(grievance.status);

  return (
    <div>
      {/* Back Button */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Main Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', minHeight: '600px' }}>
        
        {/* Left Side - Complaint Details */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: '#343a40' }}>Complaint Details</h2>
          
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px', marginBottom: '15px' }}>
              <strong>Grievance ID:</strong>
              <span style={{ color: '#007bff', fontFamily: 'monospace' }}>{grievance.id}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px', marginBottom: '15px' }}>
              <strong>Date:</strong>
              <span>{format(new Date(grievance.date), 'MMMM dd, yyyy')}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px', marginBottom: '15px' }}>
              <strong>Location:</strong>
              <span>{grievance.location}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px', marginBottom: '15px' }}>
              <strong>Citizen:</strong>
              <div>
                <div style={{ fontWeight: '500' }}>{grievance.citizenName}</div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>{grievance.citizenPhone}</div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px', marginBottom: '20px' }}>
              <strong>Status:</strong>
              <span className={getStatusBadgeClass(grievance.status)}>
                {grievance.status}
              </span>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <strong style={{ display: 'block', marginBottom: '10px' }}>Citizen's Complaint:</strong>
            <div style={{ 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              borderRadius: '4px',
              border: '1px solid #e9ecef',
              lineHeight: '1.5'
            }}>
              {grievance.citizenComplaint}
            </div>
          </div>

          {/* Status Control */}
          <div>
            <strong style={{ display: 'block', marginBottom: '10px' }}>Update Status:</strong>
            {nextStatusOptions.length > 0 ? (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {nextStatusOptions.map(status => (
                  <button
                    key={status}
                    className={`btn ${status === 'In-Progress' ? 'btn-warning' : 'btn-success'}`}
                    onClick={() => handleStatusUpdate(status)}
                    disabled={isUpdatingStatus}
                  >
                    {isUpdatingStatus ? 'Updating...' : `Mark as ${status}`}
                  </button>
                ))}
              </div>
            ) : (
              <p style={{ color: '#6c757d', fontStyle: 'italic' }}>
                This grievance is already resolved.
              </p>
            )}
          </div>
        </div>

        {/* Right Side - Chat Interface */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', color: '#343a40' }}>Communication</h2>
          
          <div className="chat-container">
            <div className="chat-messages">
              {grievance.chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`chat-message ${message.sender}`}
                >
                  <div style={{ marginBottom: '5px' }}>
                    <strong style={{ fontSize: '12px', opacity: 0.8 }}>
                      {message.sender === 'citizen' ? grievance.citizenName : user.name}
                    </strong>
                    <span style={{ fontSize: '11px', opacity: 0.6, marginLeft: '10px' }}>
                      {format(new Date(message.timestamp), 'MMM dd, HH:mm')}
                    </span>
                  </div>
                  <div>{message.message}</div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="chat-input-container">
              <input
                type="text"
                className="chat-input"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message to the citizen..."
                maxLength={500}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={!newMessage.trim()}
              >
                Send
              </button>
            </form>
          </div>

          <div style={{ marginTop: '15px', fontSize: '12px', color: '#6c757d' }}>
            <p>💡 <strong>Tip:</strong> Keep citizens informed about the progress of their grievance. Regular updates help build trust and transparency.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrievanceDetail;
