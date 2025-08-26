import { useState, useEffect } from "react";

function Insight() {
  const [insight, setInsight] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/insight"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setInsight(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="insight mb-30">
      <div className="insight-boxes max-w-300 mx-auto py-20">
        <div className="insight-box flex justify-between py-10">
          <div className="sec-1 max-w-150">
            <h3 className="text-green-400">{insight?.headings?.[0]}</h3>
            <h1 className="text-3xl font-black">{insight?.headings?.[1]}</h1>
          </div>
          <div className="sec-2 max-w-130">
            <p className="py-6 text-sm">{insight?.headings?.[2]}</p>
          </div>
        </div>
        <div className="insight-box flex justify-around">
          <div className="sec-1 bg-gray-700 p-10 m-10 w-500">
            <h2 className="text-xl font-bold pb-4">
              {insight?.insightDetails?.innovation[0]}
            </h2>
            <p className="text-sm">{insight?.insightDetails?.innovation[1]}</p>
          </div>
          <div className="sec-2  bg-gray-100 p-10 m-10 text-black w-500">
            <h2 className="text-xl font-bold pb-4">
              {insight?.insightDetails?.marketResearch[0]}
            </h2>
            <p className="text-sm">
              {insight?.insightDetails?.marketResearch[1]}
            </p>
          </div>
          <div className="sec-3 bg-gray-700 p-10 m-10 w-500">
            <h2 className="text-xl font-bold pb-4">
              {insight?.insightDetails?.accuracy[0]}
            </h2>
            <p className="text-sm">{insight?.insightDetails?.accuracy[1]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Insight;
