import React from 'react';
import { Hash, MapPin, Calendar, User, Phone, AlertCircle } from 'lucide-react';
import { getStatusColor, getPriorityColor } from '../../utils/helpers';

const ComplaintDetails = ({ grievance, onStatusUpdate }) => {
  return (
    <div className="w-1/2 p-6 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <Hash className="w-5 h-5 text-gray-500" />
          <span className="text-lg font-mono font-bold text-gray-900">
            {grievance.id}
          </span>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Citizen's Complaint</h3>
          <p className="text-gray-700 leading-relaxed">{grievance.complaint}</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Location:</span>
            <span className="font-medium">{grievance.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Date:</span>
            <span className="font-medium">{grievance.date}</span>
          </div>
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Citizen:</span>
            <span className="font-medium">{grievance.citizenName}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Phone:</span>
            <span className="font-medium">{grievance.citizenPhone}</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div>
            <span className="text-sm text-gray-600">Priority:</span>
            <span className={`ml-2 inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(grievance.priority)}`}>
              {grievance.priority === 'High' && <AlertCircle className="w-3 h-3 mr-1" />}
              {grievance.priority}
            </span>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Update Status</h3>
          <div className="flex space-x-3">
            <button
              onClick={() => onStatusUpdate('In-Progress')}
              className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={grievance.status === 'In-Progress' || grievance.status === 'Resolved'}
            >
              Mark In-Progress
            </button>
            <button
              onClick={() => onStatusUpdate('Resolved')}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={grievance.status === 'Resolved'}
            >
              Mark Resolved
            </button>
          </div>
          <div className="mt-4">
            <span className="text-sm text-gray-600">Current Status:</span>
            <span className={`ml-2 inline-flex px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(grievance.status)}`}>
              {grievance.status}
            </span>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Quick Actions</h4>
          <div className="space-y-2 text-sm">
            <button className="block text-left text-blue-700 hover:text-blue-900 transition-colors">
              📋 Generate Status Report
            </button>
            <button className="block text-left text-blue-700 hover:text-blue-900 transition-colors">
              📞 Schedule Field Visit
            </button>
            <button className="block text-left text-blue-700 hover:text-blue-900 transition-colors">
              📧 Send Email Update
            </button>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <div className="ml-3">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Please update the citizen regularly about the progress of their complaint.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;