import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddJob = () => {

  const navigate = useNavigate();

  const [job, setjob] = useState({
    companyName: "",
    description: "",
    location: ""
  })

  function jobHandler(e) {
    const { name, value } = e.target
    setjob((old) => ({
      ...old,
      [name]: value
    }))
  }

  function jobadded(e) {
    e.preventDefault()

    axios.post(
      "http://localhost:8080/jobs/saved",
      job,
      {
        headers: {
          role: localStorage.getItem("role")
        }
      }
    )
      .then((res) => {
        alert("Job Added Successfully ✅")
        navigate("/showjobs")
      })
      .catch((error) => {
        console.log(error)
        alert("Something went wrong ❌")
      })
  }

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-lg p-4">
            <h3 className="text-center text-primary fw-bold mb-4">
              Add New Job
            </h3>

            <form onSubmit={jobadded}>

              {/* Company Name */}
              <div className="mb-3">
                <label className="form-label">Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Company Name"
                  name="companyName"
                  value={job.companyName}
                  onChange={jobHandler}
                  required
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Job Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter Job Description"
                  name="description"
                  value={job.description}
                  onChange={jobHandler}
                  required
                />
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Location"
                  name="location"
                  value={job.location}
                  onChange={jobHandler}
                  required
                />
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success">
                  Add Job
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/admin")}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>

    </div>
  )
}

export default AddJob
