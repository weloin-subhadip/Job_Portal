import React from "react";
// import Practice from './Practice';
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/layout/HeroSection";
import FeaturedJobs from "./components/jobs/FeaturedJobs";
import PopularCategories from "./components/jobs/popularCategories";
import HowItWork from "./components/common/HowItWork";


export const App = () => {
  return (
    <>
      {/* <Practice /> */}
      <Navbar />
      <HeroSection
        title="Find Your Dream Job"
        subTitle="Discover thousands of opportunities and build your career."
      />
      <FeaturedJobs />
      <PopularCategories />
      <HowItWork />
      
    </>
  );
};

export default App;
