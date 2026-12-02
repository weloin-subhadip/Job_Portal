import { useEffect, useState } from "react";
import JobCard from "../../components/jobs/JobCard";
import { jobs } from "../../components/jobs/FeaturedJobs";
import "./Job.css";

const Job = () => {
  // Search and filter states
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [category, setCategory] = useState("");
  const [experience, setExperience] = useState("");
  const [salary, setSalary] = useState("");

  // Sorting state
  const [sortBy, setSortBy] = useState("latest");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  // Get minimum salary from salary string
  const getMinimumSalary = (salaryText: string) => {
    const matches = salaryText.match(/\d+(\.\d+)?/g);

    return matches ? Number(matches[0]) : 0;
  };

  // Get maximum salary from salary string
  const getMaximumSalary = (salaryText: string) => {
    const matches = salaryText.match(/\d+(\.\d+)?/g);

    return matches ? Number(matches[matches.length - 1]) : 0;
  };

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesJobType = jobType === "" || job.type === jobType;

    const matchesCategory = category === "" || job.category === category;

    const matchesExperience =
      experience === "" || job.experience === experience;

    // Salary filtering
    const minimumSalary = getMinimumSalary(job.salary);

    let matchesSalary = true;

    if (salary === "3-5") {
      matchesSalary = minimumSalary >= 3 && minimumSalary <= 5;
    } else if (salary === "5-8") {
      matchesSalary = minimumSalary > 5 && minimumSalary <= 8;
    } else if (salary === "8+") {
      matchesSalary = minimumSalary > 8;
    }

    return (
      matchesSearch &&
      matchesLocation &&
      matchesJobType &&
      matchesCategory &&
      matchesExperience &&
      matchesSalary
    );
  });

  // Sort jobs
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === "salary-high") {
      return getMaximumSalary(b.salary) - getMaximumSalary(a.salary);
    }

    if (sortBy === "salary-low") {
      return getMinimumSalary(a.salary) - getMinimumSalary(b.salary);
    }

    if (sortBy === "latest") {
      const getPostedDays = (postedAt: string) => {
        const match = postedAt.match(/\d+/);
        return match ? Number(match[0]) : 0;
      };

      return getPostedDays(a.postedAt) - getPostedDays(b.postedAt);
    }

    return 0;
  });

  // Pagination calculations
  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);

  const startIndex = (currentPage - 1) * jobsPerPage;

  const currentJobs = sortedJobs.slice(startIndex, startIndex + jobsPerPage);

  // Reset to page 1 whenever filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, location, jobType, category, experience, salary, sortBy]);

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("");
    setCategory("");
    setExperience("");
    setSalary("");
    setSortBy("latest");
    setCurrentPage(1);
  };

  return (
    <div className="find-jobs-page">
      {/* Page Heading */}
      <div className="jobs-heading">
        <h1>Find Your Dream Job</h1>
        <p>Explore opportunities and find the right job for you.</p>
      </div>

      {/* Search Section */}
      <div className="jobs-search-section">
        <input
          type="text"
          placeholder="Search job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      {/* Advanced Filters */}
      <div className="advanced-filters">
        {/* Job Type */}
        <div className="filter-group">
          <label>Job Type</label>

          <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Remote">Remote</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
        </div>

        {/* Category */}
        <div className="filter-group">
          <label>Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>

            {[...new Set(jobs.map((job) => job.category))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Experience */}
        <div className="filter-group">
          <label>Experience</label>

          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          >
            <option value="">All Experience</option>

            {[...new Set(jobs.map((job) => job.experience))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Salary */}
        <div className="filter-group">
          <label>Salary</label>

          <select value={salary} onChange={(e) => setSalary(e.target.value)}>
            <option value="">All Salaries</option>
            <option value="3-5">₹3-5 LPA</option>
            <option value="5-8">₹5-8 LPA</option>
            <option value="8+">₹8+ LPA</option>
          </select>
        </div>
      </div>

      {/* Results Heading and Sorting */}
      <div className="jobs-results-heading">
        <div>
          <h2>Available Jobs</h2>
          <p>{sortedJobs.length} jobs found</p>
        </div>

        <div className="sort-group">
          <label htmlFor="sort-jobs">Sort by:</label>

          <select
            id="sort-jobs"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="latest">Latest</option>
            <option value="salary-high">Salary: High to Low</option>
            <option value="salary-low">Salary: Low to High</option>
          </select>
        </div>
      </div>

      {/* Clear Filters */}
      <div className="filter-actions">
        <button type="button" onClick={clearFilters}>
          Clear All Filters
        </button>
      </div>

      {/* Jobs List */}
      <div className="jobs-list">
        {currentJobs.length > 0 ? (
          currentJobs.map((job) => <JobCard key={job.id} data={job} />)
        ) : (
          <p className="no-jobs">No jobs found. Try changing your filters.</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {/* Previous Button */}
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              type="button"
              key={index + 1}
              className={currentPage === index + 1 ? "active" : ""}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          {/* Next Button */}
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Job;
