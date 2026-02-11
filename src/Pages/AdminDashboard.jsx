import React from 'react'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center text-danger mb-4">Admin Dashboard</h2>

      <div className="row">

        <div className="col-md-6">
          <div className="card shadow text-center p-4">
            <h4>Add New Job</h4>
            <Link to="/addjob" className="btn btn-primary mt-3">
              Add Job
            </Link>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow text-center p-4">
            <h4>Manage Jobs</h4>
            <Link to="/showjobs" className="btn btn-warning mt-3">
              View Jobs
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard
