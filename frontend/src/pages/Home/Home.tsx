import HeroSection from "../../components/layout/HeroSection";
import CTASection from "../../components/layout/CTASection";
import HowItWork from "../../components/common/HowItWork";
import FeaturedJobs from "../../components/jobs/FeaturedJobs";
import PopularCategories from "../../components/jobs/popularCategories";
import React from "react";

const Home = () => {
  return (
    <>
      <HeroSection
        title="Find Your Dream Job"
        subTitle="Discover thousands of opportunities and build your career."
      />
      <FeaturedJobs />
      <PopularCategories />
      <HowItWork />
      <CTASection />
    </>
  );
};

export default Home;
