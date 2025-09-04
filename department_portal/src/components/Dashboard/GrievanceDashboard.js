import React from 'react';
import Header from '../Layout/Header';
import GrievanceTable from './GrievanceTable';
import { getDepartmentGrievances } from '../../utils/helpers';

const GrievanceDashboard = ({ currentUser, grievances, onSelectGrievance, onLogout }) => {
  const departmentGrievances = getDepartmentGrievances(grievances, currentUser);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Grievance Dashboard"
        subtitle={currentUser.department}
        currentUser={currentUser}
        onLogout={onLogout}
      />
      
      <div className="p-6">
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-red-600">
                {departmentGrievances.filter(g => g.status === 'New').length}
              </div>
              <div className="text-sm text-gray-600">New Cases</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-yellow-600">
                {departmentGrievances.filter(g => g.status === 'In-Progress').length}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-green-600">
                {departmentGrievances.filter(g => g.status === 'Resolved').length}
              </div>
              <div className="text-sm text-gray-600">Resolved</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-2xl font-bold text-blue-600">
                {departmentGrievances.length}
              </div>
              <div className="text-sm text-gray-600">Total Cases</div>
            </div>
          </div>
        </div>

        <GrievanceTable 
          grievances={departmentGrievances}
          onSelectGrievance={onSelectGrievance}
        />
      </div>
    </div>
  );
};

export default GrievanceDashboard;