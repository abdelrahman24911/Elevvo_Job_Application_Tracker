import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';
import ExportImport from '../components/ExportImport';

const Dashboard = () => {
  const { jobs } = useJobs();
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const statusOptions = ['all', 'applied', 'interviewing', 'offer', 'rejected'];

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.status.toLowerCase() === filter;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.applicationDate) - new Date(a.applicationDate);
      case 'oldest':
        return new Date(a.applicationDate) - new Date(b.applicationDate);
      case 'company':
        return a.companyName.localeCompare(b.companyName);
      case 'title':
        return a.jobTitle.localeCompare(b.jobTitle);
      default:
        return 0;
    }
  });

  const getStatusCounts = () => {
    return statusOptions.reduce((counts, status) => {
      if (status === 'all') {
        counts[status] = jobs.length;
      } else {
        counts[status] = jobs.filter(job => job.status.toLowerCase() === status).length;
      }
      return counts;
    }, {});
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">Job Applications</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Track and manage your job applications
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Link to="/add-job" className="btn-primary">
                Add New Job
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {statusOptions.map((status) => (
            <div
              key={status}
              className={`card cursor-pointer transition-all duration-200 ${
                filter === status ? 'ring-2 ring-primary-500' : 'hover:shadow-md'
              }`}
              onClick={() => setFilter(status)}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {statusCounts[status]}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                  {status === 'all' ? 'Total' : status}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters and Export/Import */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <label htmlFor="filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Filter by Status
              </label>
              <select
                id="filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Statuses</option>
                <option value="applied">Applied</option>
                <option value="interviewing">Interviewing</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="sort" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Sort by
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="company">Company Name</option>
                <option value="title">Job Title</option>
              </select>
            </div>
          </div>
          
          <ExportImport />
        </div>

        {/* Jobs List */}
        {sortedJobs.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No job applications</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {filter === 'all' 
                ? "Get started by adding your first job application."
                : `No applications with status "${filter}".`
              }
            </p>
            {filter === 'all' && (
              <div className="mt-6">
                <Link to="/add-job" className="btn-primary">
                  Add Job Application
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
