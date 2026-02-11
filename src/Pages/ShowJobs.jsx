import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Updatejobs from './Updatejobs'

const ShowJobs = () => {
  const [jobs, setJobs] = useState([])
  const [jobid, setjobId] = useState(null)
  const role = localStorage.getItem("role")

  useEffect(() => {
    getjobs()
  }, [])

  function getjobs() {
    axios.get("http://localhost:8080/jobs/all")
      .then((res) => {
        setJobs(res.data)
      })
  }

  function deleteJob(jobId) {
    axios.delete(`http://localhost:8080/jobs/remove/${jobId}`, {
      headers: { role: role }
    })
      .then((res) => {
        alert(res.data)
        getjobs()
      })
  }

  function applyjob(jobid) {
    const application = {
      userId: localStorage.getItem("userId"),
      jobId: jobid
    }

    axios.post("http://localhost:8080/jobApplication/apply",
      application,
      { headers: { role: role } }
    )
      .then(() => alert("Applied Successfully"))
  }

  return (
    <div className="container mt-4">

      <div className="card shadow-lg p-4">
        <h3 className="text-center mb-4 text-primary fw-bold">
          Available Jobs
        </h3>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Company</th>
                <th>Description</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job, index) => (
                <tr key={job.jobId}>
                  <td>{index + 1}</td>
                  <td>{job.companyName}</td>
                  <td>{job.description}</td>
                  <td>{job.location}</td>

                  <td>
                    {role === 'ADMIN' && (
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteJob(job.jobId)}
                        >
                          Delete
                        </button>

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => setjobId(job.jobId)}
                        >
                          Edit
                        </button>
                      </div>
                    )}

                    {role === 'USER' && (
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => applyjob(job.jobId)}
                      >
                        Apply
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Form */}
      {jobid &&
        <Updatejobs
          jobid={jobid}
          setjobId={setjobId}
          getjobs={getjobs}
        />
      }

    </div>
  )
}

export default ShowJobs
