import { useState, useEffect } from "react";

export const OurServices = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/services"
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

  const services = {
    servicesTitle: data.servicesTitle,
    servicesDescriptions: [
      data?.servicesDescriptions?.[0],
      data?.servicesDescriptions?.[1],
    ],
    servicesBoxTitles: [
      data?.servicesBoxTitles?.[0],
      data?.servicesBoxTitles?.[1],
      data?.servicesBoxTitles?.[2],
      data?.servicesBoxTitles?.[3],
    ],
    servicesBoxDescriptions: [
      data?.servicesBoxDescriptions?.[0],
      data?.servicesBoxDescriptions?.[1],
      data?.servicesBoxDescriptions?.[2],
      data?.servicesBoxDescriptions?.[3],
    ],
  };

  return (
    <div className="our-services mb-30">
      <h1 className="services-title">{services.servicesTitle}</h1>
      <p className="services-description">{services.servicesDescriptions[0]}</p>
      <p className="services-description">{services.servicesDescriptions[1]}</p>

      <div className="boxes-rapper">
        <div className="services-boxes">
          <div className="service-box">
            <ion-icon name="logo-android"></ion-icon>
            <h2>{services.servicesBoxTitles[0]}</h2>
            <p>{services.servicesBoxDescriptions[0]}</p>
          </div>
          <div className="service-box">
            <ion-icon name="logo-apple"></ion-icon>
            <h2>{services.servicesBoxTitles[1]}</h2>
            <p>{services.servicesBoxDescriptions[1]}</p>
          </div>
          <div className="service-box">
            <ion-icon name="globe-outline"></ion-icon>
            <h2>{services.servicesBoxTitles[2]}</h2>
            <p>{services.servicesBoxDescriptions[2]}</p>
          </div>
          <div className="service-box">
            <ion-icon name="brush-outline"></ion-icon>
            <h2>{services.servicesBoxTitles[3]}</h2>
            <p>{services.servicesBoxDescriptions[3]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
