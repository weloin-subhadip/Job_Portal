
import { useParams, Link } from "react-router-dom";
import { jobs } from "../../components/jobs/FeaturedJobs";
import "./ApplyJob.css";

const ApplyJob = () => {
  const { id } = useParams();

  // Find the selected job
  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return (
      <div className="job-not-found">
        <h2>Job Not Found</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Application submitted successfully!");

    // Later we will connect this form to the backend.
  };

  return (
    <div className="apply-job-page">
      <div className="apply-job-container">

        <div className="apply-job-header">
          <h1>Apply for this Job</h1>
          <p>Complete the form below to submit your application.</p>
        </div>

        <div className="apply-job-content">

          {/* Application Form */}
          <div className="application-form-section">
            <h2>Personal Information</h2>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Resume</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                />
              </div>

              <div className="form-group">
                <label>Cover Letter</label>
                <textarea
                  rows={6}
                  placeholder="Write something about yourself..."
                />
              </div>

              <button type="submit" className="submit-application-btn">
                Submit Application
              </button>

            </form>
          </div>

          {/* Job Summary */}
          <aside className="apply-job-sidebar">
            <h2>Job Summary</h2>

            <div className="apply-job-company">
              <div className="company-logo">
                {job.company.charAt(0)}
              </div>

              <div>
                <h3>{job.title}</h3>
                <p>{job.company}</p>
              </div>
            </div>

            <div className="apply-overview-item">
              <span>Location</span>
              <strong>{job.location}</strong>
            </div>

            <div className="apply-overview-item">
              <span>Job Type</span>
              <strong>{job.type}</strong>
            </div>

            <div className="apply-overview-item">
              <span>Experience</span>
              <strong>{job.experience}</strong>
            </div>

            <div className="apply-overview-item">
              <span>Salary</span>
              <strong>{job.salary}</strong>
            </div>

            <div className="apply-overview-item">
              <span>Posted</span>
              <strong>{job.postedAt}</strong>
            </div>

            <Link
              to={`/jobs/${job.id}`}
              className="back-to-details-btn"
            >
              Back to Job Details
            </Link>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default ApplyJob;
