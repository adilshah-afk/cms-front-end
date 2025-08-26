import { useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";

function OurPartnerEditor() {
  const [formData, setFormData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Our Partner Section Editor";

  // Fetch existing partner section data
  useEffect(() => {
    const fetchOurPartnerData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/our-partner"
        );

        // // Debug: Log the entire response
        // console.log("Full API Response:", response);
        // console.log("Response Data:", response.data);

        let data = response.data;
        setFormData(data);
      } catch (error) {
        console.error("Failed to fetch our partner data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchOurPartnerData();
  }, []);

  const handleDescriptionChange = (index, value) => {
    const newFormData = [...formData];
    newFormData[index] = value;
    setFormData(newFormData);
  };

  // Submitting data
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = Cookies.get("token");
    if (!token) {
      alert("Your session has expired. Please log in again.");
      return;
    }
    try {
      //   console.log("Submitting form data:", formData);
      const response = await axios.put(
        "http://localhost:3000/partner-update",
        formData
      );
      console.log("Update response:", response);
      alert("Our Partner section updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update our partner section.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold text-gray-800">
          Our Partner Editor
        </h2>
        <input
          className="w-full px-4 py-2 my-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          value={formData[0]}
          onChange={(e) => handleDescriptionChange(0, e.target.value)}
        />
        <input
          className="w-full px-4 py-2 my-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          value={formData[1]}
          onChange={(e) => handleDescriptionChange(1, e.target.value)}
        />
        <textarea
          className="w-full h-30 px-4 py-2 my-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={formData[2]}
          onChange={(e) => handleDescriptionChange(2, e.target.value)}
        />
        <button
          type="submit"
          className="cursor-pointer px-6 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition duration-200"
        >
          Update Our Partner section
        </button>
      </form>
    </div>
  );
}

export default OurPartnerEditor;
