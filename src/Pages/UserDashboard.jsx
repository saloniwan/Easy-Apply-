import React from 'react'
import { Link } from 'react-router-dom'

const UserDashboard = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center text-success mb-4">User Dashboard</h2>

      <div className="card shadow text-center p-4">
        <h4>Browse Available Jobs</h4>
        <Link to="/showjobs" className="btn btn-success mt-3">
          View Jobs
        </Link>
      </div>
    </div>
  )
}

export default UserDashboard
