import React from "react";

interface Process {
  id: number;
  logo: string;
  title: string;
  description: string;
}

const jobProcess: Process[] = [
  {
    id: 1,
    logo: "user-plus",
    title: "Create an Account",
    description:
      "Sign up and create your profile to get started with your job search.",
  },
  {
    id: 2,
    logo: "search",
    title: "Find Your Job",
    description:
      "Explore thousands of job opportunities and find the right job for your skills.",
  },
  {
    id: 3,
    logo: "file-check",
    title: "Apply for Jobs",
    description:
      "Apply for your favorite jobs and take the next step in your career.",
  },
];

const HowItWork = () => {
  return (
    <section className="how-it-works">
      <div className="how-header">
        <h2>How It Works</h2>
        <p>Find your dream job in three simple steps.</p>
      </div>

      <div className="process-container">
        {jobProcess.map((job) => (
          <div className="process-card" key={job.id}>
            <h2>{job.title}</h2>
            <p>{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWork;
