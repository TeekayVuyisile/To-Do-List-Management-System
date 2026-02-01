import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container py-5">
      <div className="row align-items-center min-vh-80">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold text-primary mb-4">
            Organize Your Life with TodoApp
          </h1>
          <p className="lead mb-4">
            The ultimate task management solution that helps you stay organized, 
            meet deadlines, and boost your productivity. Create todo lists, set deadlines, 
            and track your progress effortlessly.
          </p>
          <div className="d-flex gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-primary btn-lg">
                  Go to Dashboard
                </Link>
                <Link to="/todos" className="btn btn-outline-primary btn-lg">
                  My Todo Lists
                </Link>
              </>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-outline-primary btn-lg">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card shadow-lg">
            <div className="card-body p-4">
              <h3 className="card-title mb-4">Features</h3>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-check-circle-fill text-success fs-4 me-3"></i>
                    <div>
                      <h6>Task Management</h6>
                      <p className="text-muted small mb-0">Create and organize tasks easily</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-clock-fill text-warning fs-4 me-3"></i>
                    <div>
                      <h6>Deadline Tracking</h6>
                      <p className="text-muted small mb-0">Set and monitor deadlines</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-graph-up text-info fs-4 me-3"></i>
                    <div>
                      <h6>Progress Insights</h6>
                      <p className="text-muted small mb-0">Track your completion rates</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-shield-check text-success fs-4 me-3"></i>
                    <div>
                      <h6>Secure & Private</h6>
                      <p className="text-muted small mb-0">Your data is always safe</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;