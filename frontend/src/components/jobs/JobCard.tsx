import type { JobData } from "./FeaturedJobs";

interface JobCardProps {
  data: JobData;
}

const JobCard = ({ data }: JobCardProps) => {
  return (
    <div className="job-card">
      <h3>{data.title}</h3>
      <p>{data.company}</p>
      <p>{data.location}</p>
      <p>{data.salary}</p>
      <p>{data.type}</p>
      <p>{data.experience}</p>
      <p>{data.description}</p>
      <span>{data.postedAt}</span>
    </div>
  );
};

export default JobCard;