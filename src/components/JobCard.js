import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'applied':
        return 'status-applied';
      case 'interviewing':
        return 'status-interviewing';
      case 'offer':
        return 'status-offer';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Link to={`/job/${job.id}`} className="block">
      <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {job.jobTitle}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">{job.companyName}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
            {job.status}
          </span>
        </div>
        
        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <span>Applied: {formatDate(job.applicationDate)}</span>
          {job.notes && (
            <span className="text-primary-600 dark:text-primary-400">Has notes</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
