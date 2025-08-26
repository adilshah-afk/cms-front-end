import { useState, useEffect } from "react";

export const AboutUs = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/about-us"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const aboutUs = {
    aboutTitle: data.aboutTitle,
    experience: {
      time: data?.experience?.time,
      description: data?.experience?.description,
    },
    rewards: {
      count: data?.rewards?.count,
      description: data?.rewards?.description,
    },
    projects: {
      count: data?.projects?.count,
      description: data?.projects?.description,
    },
    aboutImage: data?.aboutImage,
    aboutDescription: data.aboutDescription,
  };

  return (
    <div className="about-us">
      <h1 className="about-title">{aboutUs.aboutTitle}</h1>
      <div className="card-section">
        <div className="boxes">
          <div className="box">
            <h2 className="box-title">{aboutUs.experience.time}</h2>
            <p className="box-description">{aboutUs.experience.description}</p>
          </div>
          <div className="box">
            <h2 className="box-title">{aboutUs.rewards.count} Awards</h2>
            <p className="box-description">{aboutUs.rewards.description}</p>
          </div>
          <div className="box">
            <h2 className="box-title">{aboutUs.projects.count}+ Projects</h2>
            <p className="box-description">{aboutUs.projects.description}</p>
          </div>
        </div>
        <img src={aboutUs.aboutImage} alt="About Us" className="about-image" />
        <p className="about-description">{aboutUs.aboutDescription}</p>
      </div>
    </div>
  );
};
