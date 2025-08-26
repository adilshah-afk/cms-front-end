import { useState, useEffect } from "react";

export const MainSection = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/landing-page/home");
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

  const mainSection = {
    title: data.title,
    description: data.description,
    buttonText: data.buttonText,
  };

  return (
    <main className="hero">
      <div className="card">
        <h1 className="main-title">{mainSection.title}</h1>
        <p className="main-description">{mainSection.description}</p>
        <button className="main-button btn">{mainSection.buttonText}</button>
      </div>
    </main>
  );
};
