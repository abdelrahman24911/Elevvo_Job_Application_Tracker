import React, { createContext, useContext, useReducer, useEffect } from 'react';

const JobContext = createContext();

// Action types
const ACTIONS = {
  ADD_JOB: 'ADD_JOB',
  UPDATE_JOB: 'UPDATE_JOB',
  DELETE_JOB: 'DELETE_JOB',
  LOAD_JOBS: 'LOAD_JOBS',
  IMPORT_JOBS: 'IMPORT_JOBS'
};

// Initial state
const initialState = {
  jobs: []
};

// Reducer function
const jobReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_JOB:
      return {
        ...state,
        jobs: [...state.jobs, action.payload]
      };
    case ACTIONS.UPDATE_JOB:
      return {
        ...state,
        jobs: state.jobs.map(job => 
          job.id === action.payload.id ? action.payload : job
        )
      };
    case ACTIONS.DELETE_JOB:
      return {
        ...state,
        jobs: state.jobs.filter(job => job.id !== action.payload)
      };
    case ACTIONS.LOAD_JOBS:
      return {
        ...state,
        jobs: action.payload
      };
    case ACTIONS.IMPORT_JOBS:
      return {
        ...state,
        jobs: action.payload
      };
    default:
      return state;
  }
};

// Provider component
export const JobProvider = ({ children }) => {
  const [state, dispatch] = useReducer(jobReducer, initialState);

  // Load jobs from localStorage on mount
  useEffect(() => {
    const savedJobs = localStorage.getItem('jobApplications');
    if (savedJobs) {
      try {
        const jobs = JSON.parse(savedJobs);
        dispatch({ type: ACTIONS.LOAD_JOBS, payload: jobs });
      } catch (error) {
        console.error('Error loading jobs from localStorage:', error);
      }
    }
  }, []);

  // Save jobs to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem('jobApplications', JSON.stringify(state.jobs));
  }, [state.jobs]);

  // Action creators
  const addJob = (job) => {
    const newJob = {
      ...job,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: ACTIONS.ADD_JOB, payload: newJob });
  };

  const updateJob = (job) => {
    dispatch({ type: ACTIONS.UPDATE_JOB, payload: job });
  };

  const deleteJob = (jobId) => {
    dispatch({ type: ACTIONS.DELETE_JOB, payload: jobId });
  };

  const importJobs = (jobs) => {
    dispatch({ type: ACTIONS.IMPORT_JOBS, payload: jobs });
  };

  const exportJobs = () => {
    const dataStr = JSON.stringify(state.jobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `job-applications-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const value = {
    jobs: state.jobs,
    addJob,
    updateJob,
    deleteJob,
    importJobs,
    exportJobs
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};

// Custom hook to use the context
export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};
