import { useState, useEffect } from "react";
import axios from "axios";

function FooterEditor() {
  const [footerData, setFooterData] = useState({
    intro: [],
    usefulLinks: [],
    ourServices: [],
    contactUs: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Footer Editor";

  // Fetch existing footer data
  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/footer"
        );
        setFooterData(response.data);
      } catch (error) {
        console.error("Failed to fetch footer data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  const handleChange = (section, index, value) => {
    setFooterData((prev) => {
      const updatedSection = [...prev[section]];
      updatedSection[index] = value;
      return { ...prev, [section]: updatedSection };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:3000/footer-update",
        footerData
      );
      console.log("Update response:", response);
      alert("Footer section updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update footer section.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  const renderInputs = (sectionName) => (
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-gray-700 mb-1 capitalize">
        {sectionName.replace(/([A-Z])/g, " $1")}
      </h3>
      {footerData[sectionName].map((item, index) => (
        <input
          key={`${sectionName}-${index}`}
          className="w-full px-4 py-2 my-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          value={item}
          onChange={(e) => handleChange(sectionName, index, e.target.value)}
        />
      ))}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Footer Editor
        </h2>
        {renderInputs("intro")}
        {renderInputs("usefulLinks")}
        {renderInputs("ourServices")}
        {renderInputs("contactUs")}

        <button
          type="submit"
          className="cursor-pointer mt-4 px-6 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition duration-200"
        >
          Update Footer Section
        </button>
      </form>
    </div>
  );
}

export default FooterEditor;
