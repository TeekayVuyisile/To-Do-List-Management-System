import React from 'react';

const ProgressChart = ({ completed, pending, failed, total }) => {
  const completedPercent = total > 0 ? (completed / total) * 100 : 0;
  const pendingPercent = total > 0 ? (pending / total) * 100 : 0;
  const failedPercent = total > 0 ? (failed / total) * 100 : 0;

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white">
        <h6 className="card-title mb-0">Task Distribution</h6>
      </div>
      <div className="card-body">
        <div className="progress" style={{ height: '20px' }}>
          {completedPercent > 0 && (
            <div
              className="progress-bar bg-success"
              style={{ width: `${completedPercent}%` }}
              title={`${completed} completed`}
            >
              {completedPercent >= 15 && `${Math.round(completedPercent)}%`}
            </div>
          )}
          {pendingPercent > 0 && (
            <div
              className="progress-bar bg-warning"
              style={{ width: `${pendingPercent}%` }}
              title={`${pending} pending`}
            >
              {pendingPercent >= 15 && `${Math.round(pendingPercent)}%`}
            </div>
          )}
          {failedPercent > 0 && (
            <div
              className="progress-bar bg-danger"
              style={{ width: `${failedPercent}%` }}
              title={`${failed} failed`}
            >
              {failedPercent >= 15 && `${Math.round(failedPercent)}%`}
            </div>
          )}
        </div>
        
        {total === 0 ? (
          <p className="text-muted text-center mt-3 mb-0">No tasks available</p>
        ) : (
          <div className="row text-center mt-3">
            <div className="col-4">
              <div className="text-success">
                <strong>{completed}</strong>
                <div className="small">Completed</div>
              </div>
            </div>
            <div className="col-4">
              <div className="text-warning">
                <strong>{pending}</strong>
                <div className="small">Pending</div>
              </div>
            </div>
            <div className="col-4">
              <div className="text-danger">
                <strong>{failed}</strong>
                <div className="small">Failed</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressChart;