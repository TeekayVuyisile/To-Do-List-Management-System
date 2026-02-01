import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTodos } from '../context/TodoContext';
import TodoListCard from '../components/todos/TodoListCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const TodoPage = () => {
  const { todos, getTodos, loading } = useTodos();

  useEffect(() => {
    getTodos();
  }, []);

  const groupedTodos = todos.reduce((groups, todo) => {
    const date = new Date(todo.createdDate).toLocaleDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(todo);
    return groups;
  }, {});

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="display-6 fw-bold text-primary">My Todo Lists</h1>
              <p className="lead text-muted mb-0">
                Organize your tasks by day and track your progress
              </p>
            </div>
            <Link to="/todos/create" className="btn btn-primary btn-lg">
              <i className="bi bi-plus-circle me-2"></i>
              New Todo List
            </Link>
          </div>
        </div>
      </div>

      {loading && todos.length === 0 ? (
        <div className="d-flex justify-content-center align-items-center min-vh-50">
          <LoadingSpinner text="Loading your todo lists..." />
        </div>
      ) : todos.length === 0 ? (
        <div className="row justify-content-center">
          <div className="col-md-6 text-center py-5">
            <i className="bi bi-inbox display-1 text-muted"></i>
            <h3 className="mt-3 text-muted">No todo lists yet</h3>
            <p className="text-muted mb-4">
              Create your first todo list to start organizing your tasks
            </p>
            <Link to="/todos/create" className="btn btn-primary btn-lg">
              Create Your First Todo List
            </Link>
          </div>
        </div>
      ) : (
        <div className="row">
          <div className="col-12">
            {Object.entries(groupedTodos).map(([date, dateTodos]) => (
              <div key={date} className="mb-5">
                <h4 className="text-muted mb-3 border-bottom pb-2">
                  {new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </h4>
                <div className="row">
                  {dateTodos.map(todo => (
                    <div key={todo.id} className="col-lg-6 col-xl-4 mb-4">
                      <TodoListCard todo={todo} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Floating Action Button for Mobile */}
      <div className="d-lg-none position-fixed bottom-0 end-0 p-3">
        <Link 
          to="/todos/create" 
          className="btn btn-primary rounded-circle shadow-lg"
          style={{ width: '60px', height: '60px' }}
        >
          <i className="bi bi-plus fs-4"></i>
        </Link>
      </div>
    </div>
  );
};

export default TodoPage;