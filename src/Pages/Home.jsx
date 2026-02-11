import React from "react";

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="fw-bold mb-3">Find Your Dream Job</h1>
          <p className="lead mb-4">
            Search thousands of jobs from top companies
          </p>

          <div className="row justify-content-center">
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Job title"
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Location"
              />
            </div>
            <div className="col-md-2 mb-2">
              <button className="btn btn-dark w-100">
                Search Jobs
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* JOB CATEGORIES */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4">Popular Job Categories</h2>
        <div className="row text-center">
          {[
            "IT & Software",
            "Marketing",
            "Finance",
            "HR",
            "Sales",
            "Customer Support",
          ].map((category, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title fw-semibold">{category}</h5>
                  <p className="text-muted">100+ Open Positions</p>
                  <button className="btn btn-outline-primary btn-sm">
                    View Jobs
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Why Choose EasyApply?</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <h5 className="fw-semibold">✔ Verified Companies</h5>
              <p className="text-muted">
                Only trusted & verified recruiters
              </p>
            </div>
            <div className="col-md-4 mb-3">
              <h5 className="fw-semibold">✔ Easy Apply</h5>
              <p className="text-muted">
                Apply to jobs in just one click
              </p>
            </div>
            <div className="col-md-4 mb-3">
              <h5 className="fw-semibold">✔ Career Growth</h5>
              <p className="text-muted">
                Jobs that help you grow professionally
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="container my-5 text-center">
        <h3 className="fw-bold mb-3">Ready to take the next step?</h3>
        <p className="text-muted mb-4">
          Create your profile and apply for jobs today
        </p>
        <button className="btn btn-primary px-4 me-2">Register</button>
        <button className="btn btn-outline-primary px-4">Login</button>
      </div>
    </>
  );
};

export default Home;
