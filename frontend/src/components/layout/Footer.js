import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5 className="mb-3">
              <i className="bi bi-check-circle-fill text-primary me-2"></i>
              TodoApp
            </h5>
            <p className="text-muted">
              Organize your tasks, boost your productivity, and achieve your goals with our intuitive todo list application.
            </p>
          </div>
          <div className="col-md-3">
            <h6 className="mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-muted text-decoration-none">Home</a></li>
              <li><a href="/login" className="text-muted text-decoration-none">Login</a></li>
              <li><a href="/register" className="text-muted text-decoration-none">Register</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="mb-3">Connect</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted">
                <i className="bi bi-github fs-5"></i>
              </a>
              <a href="#" className="text-muted">
                <i className="bi bi-twitter fs-5"></i>
              </a>
              <a href="#" className="text-muted">
                <i className="bi bi-linkedin fs-5"></i>
              </a>
            </div>
          </div>
        </div>
        <hr className="my-4 bg-secondary" />
        <div className="text-center text-muted">
          <small>&copy; 2024 TodoApp. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;