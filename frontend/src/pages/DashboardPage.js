import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTodos } from '../context/TodoContext';
import StatsCard from '../components/dashboard/StatsCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DashboardPage = () => {
  const { user } = useAuth();
  const { todos, getTodos, loading } = useTodos();
  const [stats, setStats] = useState({
    totalTodos: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    failedTasks: 0,
    completionRate: 0
  });

  useEffect(() => {
    getTodos();
  }, []);

  useEffect(() => {
    if (todos.length > 0) {
      calculateStats();
    }
  }, [todos]);

  const calculateStats = () => {
    let totalTasks = 0;
    let completedTasks = 0;
    let failedTasks = 0;

    todos.forEach(todo => {
      totalTasks += todo.stats.total;
      completedTasks += todo.stats.completed;
      failedTasks += todo.stats.failed;
    });

    const pendingTasks = totalTasks - completedTasks - failedTasks;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    setStats({
      totalTodos: todos.length,
      totalTasks,
      completedTasks,
      pendingTasks,
      failedTasks,
      completionRate
    });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading && todos.length === 0) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center align-items-center min-vh-50">
          <LoadingSpinner text="Loading your dashboard..." />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Welcome Section */}
      <div className="row mb-5">
        <div className="col-12">
          <h1 className="display-6 fw-bold text-primary">
            {getGreeting()}, {user?.firstName || user?.username}! 👋
          </h1>
          <p className="lead text-muted">
            Here's your productivity overview
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-5">
        <div className="col-md-3 mb-4">
          <StatsCard
            title="Total Todo Lists"
            value={stats.totalTodos}
            icon="bi-folder"
            color="primary"
          />
        </div>
        <div className="col-md-3 mb-4">
          <StatsCard
            title="Total Tasks"
            value={stats.totalTasks}
            icon="bi-list-check"
            color="info"
          />
        </div>
        <div className="col-md-3 mb-4">
          <StatsCard
            title="Completed Tasks"
            value={stats.completedTasks}
            icon="bi-check-circle"
            color="success"
          />
        </div>
        <div className="col-md-3 mb-4">
          <StatsCard
            title="Completion Rate"
            value={`${stats.completionRate}%`}
            icon="bi-graph-up"
            color="warning"
          />
        </div>
      </div>

      {/* Quick Actions & Recent Todos */}
      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                <i className="bi bi-clock-history me-2"></i>
                Recent Todo Lists
              </h5>
            </div>
            <div className="card-body">
              {todos.length === 0 ? (
                <div className="text-center py-4">
                  <i className="bi bi-inbox display-1 text-muted"></i>
                  <h5 className="mt-3 text-muted">No todo lists yet</h5>
                  <p className="text-muted">Create your first todo list to get started</p>
                  <Link to="/todos/create" className="btn btn-primary">
                    Create Todo List
                  </Link>
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {todos.slice(0, 5).map(todo => (
                    <div key={todo.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">{todo.title}</h6>
                        <small className="text-muted">
                          Created: {new Date(todo.createdDate).toLocaleDateString()}
                          {todo.deadlineDate && (
                            <span className="ms-2">
                              • Deadline: {new Date(todo.deadlineDate).toLocaleDateString()}
                            </span>
                          )}
                        </small>
                      </div>
                      <div className="d-flex gap-2">
                        <span className={`mt-2 badge ${todo.stats.completed > 0 ? 'bg-success' : 'bg-secondary'}`}>
                          {todo.stats.completed}/{todo.stats.total} done
                        </span>
                        <Link 
                          to={`/todos/${todo.id}`}
                          className="btn btn-sm btn-outline-primary"
                        ><i class="bi bi-eye-fill mx-1"></i>
                          View
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          {/* Quick Actions */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                <i className="bi bi-lightning me-2"></i>
                Quick Actions
              </h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/todos/create" className="btn btn-primary">
                  <i className="bi bi-plus-circle me-2"></i>
                  Create New Todo List
                </Link>
                <Link to="/todos" className="btn btn-outline-primary">
                  <i className="bi bi-list-check me-2"></i>
                  View All Todos
                </Link>
              </div>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="card shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                <i className="bi bi-pie-chart me-2"></i>
                Progress Overview
              </h5>
            </div>
            <div className="card-body">
              {stats.totalTasks === 0 ? (
                <p className="text-muted text-center mb-0">No tasks yet</p>
              ) : (
                <>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Completed</span>
                    <span className="fw-bold text-success">{stats.completedTasks}</span>
                  </div>
                  <div className="progress mb-3" style={{ height: '8px' }}>
                    <div 
                      className="progress-bar bg-success" 
                      style={{ width: `${stats.completionRate}%` }}
                    ></div>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span>Pending</span>
                    <span className="fw-bold text-warning">{stats.pendingTasks}</span>
                  </div>
                  <div className="progress mb-3" style={{ height: '8px' }}>
                    <div 
                      className="progress-bar bg-warning" 
                      style={{ width: `${(stats.pendingTasks / stats.totalTasks) * 100}%` }}
                    ></div>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span>Failed</span>
                    <span className="fw-bold text-danger">{stats.failedTasks}</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div 
                      className="progress-bar bg-danger" 
                      style={{ width: `${(stats.failedTasks / stats.totalTasks) * 100}%` }}
                    ></div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;