import { useState, useEffect } from "react";

function OurPartner() {
  const [ourPartner, setOurPartner] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/our-partner"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setOurPartner(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="ourPartner-section py-10 px-30 bg-gray-200">
      <div className="text-box max-w-200 mx-auto">
        <p className="small-text">{ourPartner[0]}</p>
        <h1 className="text-3xl py-3">{ourPartner[1]}</h1>
        <p className="">{ourPartner[2]}</p>
      </div>
    </div>
  );
}

export default OurPartner;
