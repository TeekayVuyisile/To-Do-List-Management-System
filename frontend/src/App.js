import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TodoProvider } from './context/TodoContext';

// Test each import individually
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardPage from './pages/DashboardPage';
import TodoPage from './pages/TodoPage';
import TodoDetailPage from './pages/TodoDetail';
import CreateTodo from './pages/CreateTodo';
import PrivateRoute from './components/common/PrivateRoute';

import './styles/App.css';

function App() {
  console.log('All components loaded successfully');
  
  return (
    <AuthProvider>
      <TodoProvider>
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes - Check which one is line 39 */}
            <Route path="/dashboard" element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            } />
            <Route path="/todos" element={
              <PrivateRoute>
                <TodoPage />
              </PrivateRoute>
            } />
            <Route path="/todos/create" element={
              <PrivateRoute>
                <CreateTodo />
              </PrivateRoute>
            } />
            <Route path="/todos/:id" element={
              <PrivateRoute>
                <TodoDetailPage />
              </PrivateRoute>
            } />
          </Routes>
        </Layout>
      </TodoProvider>
    </AuthProvider>
  );
}

export default App;