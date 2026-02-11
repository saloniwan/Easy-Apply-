import axios from "axios";
import React, { useEffect, useState } from "react";

const Updatejobs = ({ jobid, setjobId, getjobs }) => {

  const [job, setjob] = useState({
    companyName: "",
    description: "",
    location: ""
  });

  const role = localStorage.getItem("role");

  // ✅ GET BY ID
  useEffect(() => {
    if (jobid) {
      axios.get(`http://localhost:8080/jobs/byId/${jobid}`)
        .then((res) => {
          setjob(res.data);
        })
        .catch((err) => console.log(err));
    }
  }, [jobid]);

  function jobHandler(e) {
    const { name, value } = e.target;
    setjob((old) => ({
      ...old,
      [name]: value
    }));
  }

  function updateJob(e) {
    e.preventDefault();

    axios.put(
      `http://localhost:8080/jobs/edit/${jobid}`,
      job,
      {
        headers: {
          role: role
        }
      }
    )
    .then((res) => {
      alert("Job Updated Successfully ✅");
      getjobs();
      setjobId(null);
    })
    .catch((err) => console.log(err));
  }

  return (
    <div className="container mt-4 d-flex justify-content-center">
      <div className="card shadow-lg border-0 p-4" style={{ width: "500px", borderRadius: "15px" }}>
        
        <h4 className="text-center mb-4 text-primary fw-bold">
          ✏️ Update Job Details
        </h4>

        <form onSubmit={updateJob}>

          <div className="mb-3">
            <label className="form-label fw-semibold">Company Name</label>
            <input
              type="text"
              name="companyName"
              className="form-control"
              value={job.companyName}
              onChange={jobHandler}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="3"
              value={job.description}
              onChange={jobHandler}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Location</label>
            <input
              type="text"
              name="location"
              className="form-control"
              value={job.location}
              onChange={jobHandler}
              required
            />
          </div>

          <div className="d-flex justify-content-between">
            <button className="btn btn-success px-4" type="submit">
              Update
            </button>

            <button
              className="btn btn-outline-danger px-4"
              type="button"
              onClick={() => setjobId(null)}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Updatejobs;
