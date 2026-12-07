import { useParams, Link } from "react-router-dom";
import { jobs } from "../../components/jobs/FeaturedJobs";
import "./JobDetails.css";

const JobDetails = () => {
  // Get job ID from URL
  const { id } = useParams();

  // Find the selected job
  const job = jobs.find((item) => item.id === Number(id));

  // If job does not exist
  if (!job) {
    return (
      <div className="job-not-found">
        <h2>Job Not Found</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <div className="job-details-container">
        {/* Job Header */}
        <div className="job-details-header">
          <div className="job-company-logo">{job.logo}</div>

          <div className="job-header-info">
            <h1>{job.title}</h1>
            <p>{job.company}</p>

            <div className="job-meta">
              <span>{job.location}</span>
              <span>{job.type}</span>
              <span>{job.experience}</span>
            </div>
          </div>

          <div className="job-header-action">
            <h3>{job.salary}</h3>
            <Link to={`/jobs/${job.id}/apply`} className="apply-now-btn">
              Apply Now
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="job-details-content">
          <div className="job-main-content">
            <section className="details-section">
              <h2>Job Description</h2>
              <p>{job.description}</p>
            </section>

            <section className="details-section">
              <h2>Responsibilities</h2>

              <ul>
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>Requirements</h2>

              <ul>
                {job.requirements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>Required Skills</h2>

              <div className="skills-list">
                {job.skills.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>
            </section>

            <section className="details-section">
              <h2>Qualifications</h2>

              <ul>
                {job.qualifications.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>About Company</h2>
              <p>{job.aboutCompany}</p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="job-sidebar">
            <h2>Job Overview</h2>

            <div className="overview-item">
              <span>Company</span>
              <strong>{job.company}</strong>
            </div>

            <div className="overview-item">
              <span>Location</span>
              <strong>{job.location}</strong>
            </div>

            <div className="overview-item">
              <span>Job Type</span>
              <strong>{job.type}</strong>
            </div>

            <div className="overview-item">
              <span>Experience</span>
              <strong>{job.experience}</strong>
            </div>

            <div className="overview-item">
              <span>Salary</span>
              <strong>{job.salary}</strong>
            </div>

            <div className="overview-item">
              <span>Category</span>
              <strong>{job.category}</strong>
            </div>

            <div className="overview-item">
              <span>Posted</span>
              <strong>{job.postedAt}</strong>
            </div>

            <Link to="/jobs" className="back-jobs-btn">
              Browse More Jobs
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
