import React from "react";

interface heroSectionProps {
  title: string;
  subTitle: string;
}

const HeroSection = ({ title, subTitle }: heroSectionProps) => {
  return (
    <section className="hero">
      <div>
        <h1>{title}</h1>
        <p>{subTitle}</p>

        <div className="hero-search">
          <input type="text" placeholder="job title or keyword" />
          <button>Search Jobs</button>
        </div>
      </div>

      <div className="hero-image">
        <img src="src/assets/photos/hero-image.jpeg" alt="notebook" />
      </div>
    </section>
  );
};

export default HeroSection;
