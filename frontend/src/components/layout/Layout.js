import React from 'react';
import Navigation from './Navigation';

const Layout = ({ children }) => {
  return (
    <div className="min-vh-100 bg-light">
      <Navigation />
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;  // Make sure this is default export