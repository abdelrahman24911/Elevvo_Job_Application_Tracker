import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/JobContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';
import JobDetails from './pages/JobDetails';

function App() {
  return (
    <ThemeProvider>
      <JobProvider>
        <Router>
          <div className="min-h-screen">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add-job" element={<AddJob />} />
                <Route path="/job/:id" element={<JobDetails />} />
              </Routes>
            </main>
          </div>
        </Router>
      </JobProvider>
    </ThemeProvider>
  );
}

export default App;
