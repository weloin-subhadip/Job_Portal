import type { JobData } from "../../types/job";
import { Link } from "react-router-dom";

interface JobCardProps {
  data: JobData;
}

const JobCard = ({ data }: JobCardProps) => {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="company-logo">{data.company.charAt(0)}</div>

        <span className="job-type">{data.type}</span>
      </div>

      <div className="job-card-content">
        <h3>{data.title}</h3>
        <p className="company-name">{data.company}</p>

        <div className="job-details">
          <span>{data.location}</span>
          <span>{data.experience}</span>
        </div>

        <p className="job-description">{data.description}</p>
      </div>

      <div className="job-card-footer">
        <strong>{data.salary}</strong>
        <span>{data.postedAt}</span>
      </div>

      <Link to={`/jobs/${data.id}`} className="view-details-btn">
        View Details
      </Link>
    </div>
  );
};

export default JobCard;
