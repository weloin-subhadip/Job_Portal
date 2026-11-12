
import React from "react";
import { jobs } from "./FeaturedJobs";

// Get unique categories from the jobs array
const categories = [...new Set(jobs.map((job) => job.category))];

const PopularCategories = () => {
  return (
    <section className="popular-categories">
      <div className="categories-header">
        <h2>Popular Categories</h2>
        <p>Explore jobs across different industries.</p>
      </div>

      <div className="categories-container">
        {categories.map((category) => {
          // Count jobs belonging to this category
          const jobCount = jobs.filter(
            (job) => job.category === category
          ).length;

          return (
            <div className="category-card" key={category}>
              <h3>{category}</h3>
              <p>{jobCount} Jobs Available</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PopularCategories;
