import React, { useEffect, useState } from "react";
import axios from "axios";

const HomeSectionEditor = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    buttonText: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Home Section Editor";

  // Fetch existing home section data
  useEffect(() => {
    const fetchHomeSectionData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/home"
        );

        // // Debug: Log the entire response
        // console.log("Full API Response:", response);
        // console.log("Response Data:", response.data);
        console.log(response);

        // Try different possible data structures
        let data = response.data?.home || response.data;

        // console.log("Extracted Data:", data);

        if (data) {
          const newFormData = {
            title: data.title || "",
            description: data.description || "",
            buttonText: data.buttonText || "",
          };

          //   console.log("Setting Form Data:", newFormData);
          setFormData(newFormData);
        } else {
          console.warn("No home section data found in response");
          setError("No home section data found");
        }
      } catch (error) {
        console.error("Failed to fetch home section data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeSectionData();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      //   console.log("Submitting form data:", formData);
      const response = await axios.put(
        "http://localhost:3000/home-update",
        formData
      );
      console.log("Update response:", response);
      alert("Home section updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update home section.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Home Section Editor
        </h2>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Title:
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            placeholder="Enter main title"
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Description:
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            placeholder="Enter description"
            rows={4}
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Button Text:
          </label>
          <input
            type="text"
            value={formData.buttonText}
            onChange={(e) => handleInputChange("buttonText", e.target.value)}
            placeholder="Enter button text"
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition duration-200"
        >
          Update Home Section
        </button>
      </form>
    </div>
  );
};

export default HomeSectionEditor;
