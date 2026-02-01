import React from 'react';

const Header = () => {
  return (
    <header className="bg-dark text-white py-3 mb-4">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <h1 className="h3 mb-0">
            <i className="bi bi-check-circle-fill text-primary me-2"></i>
            MyTodoApp
          </h1>
          <nav>
            <a href="#features" className="text-white text-decoration-none me-3">Features</a>
            <a href="#about" className="text-white text-decoration-none">About</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;