import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const Dashboard = ({ grievances }) => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredGrievances = grievances.filter(grievance => 
    statusFilter === 'All' || grievance.status === statusFilter
  );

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

  const handleRowClick = (grievanceId) => {
    navigate(`/grievance/${grievanceId}`);
  };

  const getStatusCounts = () => {
    const counts = {
      total: grievances.length,
      new: grievances.filter(g => g.status === 'New').length,
      inProgress: grievances.filter(g => g.status === 'In-Progress').length,
      resolved: grievances.filter(g => g.status === 'Resolved').length
    };
    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <div>
      {/* Statistics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#007bff', margin: '0 0 10px 0' }}>{statusCounts.total}</h3>
          <p style={{ margin: 0, color: '#6c757d' }}>Total Grievances</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 10px 0' }}>{statusCounts.new}</h3>
          <p style={{ margin: 0, color: '#6c757d' }}>New</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#f57c00', margin: '0 0 10px 0' }}>{statusCounts.inProgress}</h3>
          <p style={{ margin: 0, color: '#6c757d' }}>In Progress</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>{statusCounts.resolved}</h3>
          <p style={{ margin: 0, color: '#6c757d' }}>Resolved</p>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0 }}>Grievance Dashboard</h2>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <label style={{ fontSize: '14px', fontWeight: '500' }}>Filter by Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="In-Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Grievances Table */}
        {filteredGrievances.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
            <p>No grievances found for the selected filter.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Grievance ID</th>
                  <th>Date</th>
                  <th>Location</th>
                  <th>Citizen</th>
                  <th>Complaint Summary</th>
                  <th>Status</th>
                  <th>Messages</th>
                </tr>
              </thead>
              <tbody>
                {filteredGrievances.map((grievance) => (
                  <tr 
                    key={grievance.id}
                    onClick={() => handleRowClick(grievance.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <strong style={{ color: '#007bff' }}>{grievance.id}</strong>
                    </td>
                    <td>
                      {format(new Date(grievance.date), 'MMM dd, yyyy')}
                    </td>
                    <td>{grievance.location}</td>
                    <td>
                      <div>
                        <div style={{ fontWeight: '500' }}>{grievance.citizenName}</div>
                        <div style={{ fontSize: '12px', color: '#6c757d' }}>{grievance.citizenPhone}</div>
                      </div>
                    </td>
                    <td>
                      <div style={{ maxWidth: '300px' }}>
                        {grievance.citizenComplaint.length > 80 
                          ? `${grievance.citizenComplaint.substring(0, 80)}...`
                          : grievance.citizenComplaint
                        }
                      </div>
                    </td>
                    <td>
                      <span className={getStatusBadgeClass(grievance.status)}>
                        {grievance.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ 
                          backgroundColor: '#e9ecef', 
                          padding: '2px 6px', 
                          borderRadius: '10px', 
                          fontSize: '12px' 
                        }}>
                          {grievance.chatMessages.length}
                        </span>
                        {grievance.chatMessages.some(msg => msg.sender === 'citizen' && 
                          new Date(msg.timestamp) > new Date(Date.now() - 24*60*60*1000)) && (
                          <span style={{ 
                            width: '8px', 
                            height: '8px', 
                            backgroundColor: '#dc3545', 
                            borderRadius: '50%' 
                          }}></span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
