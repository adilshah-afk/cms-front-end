import React, { useEffect, useState } from "react";
import axios from "axios";

const ServicesEditor = () => {
  const [formData, setFormData] = useState({
    servicesTitle: "",
    servicesDescriptions: [],
    servicesBoxTitles: [],
    servicesBoxDescriptions: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Services Editor";

  // Fetch existing services data
  useEffect(() => {
    const fetchServicesData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/services"
        );

        const data = response.data?.services || response.data;

        if (data) {
          setFormData({
            servicesTitle: data.servicesTitle || "",
            servicesDescriptions: data.servicesDescriptions || [],
            servicesBoxTitles: data.servicesBoxTitles || [],
            servicesBoxDescriptions: data.servicesBoxDescriptions || [],
          });
        }
      } catch (error) {
        console.error("Failed to fetch services data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchServicesData();
  }, []);

  const handleTitleChange = (value) => {
    setFormData({ ...formData, servicesTitle: value });
  };

  const handleDescriptionChange = (index, value) => {
    const newDescriptions = [...formData.servicesDescriptions];
    newDescriptions[index] = value;
    setFormData({ ...formData, servicesDescriptions: newDescriptions });
  };

  const addDescription = () => {
    setFormData({
      ...formData,
      servicesDescriptions: [...formData.servicesDescriptions, ""],
    });
  };

  const removeDescription = (index) => {
    const newDescriptions = [...formData.servicesDescriptions];
    newDescriptions.splice(index, 1);
    setFormData({ ...formData, servicesDescriptions: newDescriptions });
  };

  const handleBoxTitleChange = (index, value) => {
    const newTitles = [...formData.servicesBoxTitles];
    newTitles[index] = value;
    setFormData({ ...formData, servicesBoxTitles: newTitles });
  };

  const addBoxTitle = () => {
    setFormData({
      ...formData,
      servicesBoxTitles: [...formData.servicesBoxTitles, ""],
    });
  };

  const removeBoxTitle = (index) => {
    const newTitles = [...formData.servicesBoxTitles];
    newTitles.splice(index, 1);
    setFormData({ ...formData, servicesBoxTitles: newTitles });
  };

  const handleBoxDescriptionChange = (index, value) => {
    const newDescriptions = [...formData.servicesBoxDescriptions];
    newDescriptions[index] = value;
    setFormData({ ...formData, servicesBoxDescriptions: newDescriptions });
  };

  const addBoxDescription = () => {
    setFormData({
      ...formData,
      servicesBoxDescriptions: [...formData.servicesBoxDescriptions, ""],
    });
  };

  const removeBoxDescription = (index) => {
    const newDescriptions = [...formData.servicesBoxDescriptions];
    newDescriptions.splice(index, 1);
    setFormData({ ...formData, servicesBoxDescriptions: newDescriptions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:3000/services-update",
        formData
      );
      console.log(response);
      alert("Services section updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update Services section.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg space-y-6"
    >
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Services Section Editor
      </h2>

      {/* Services Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Services Title:
        </label>
        <input
          type="text"
          value={formData.servicesTitle}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter services section title"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm"
        />
      </div>

      {/* Services Descriptions */}
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <h3 className="text-lg font-medium text-gray-700">
          Services Descriptions
        </h3>
        {formData.servicesDescriptions.map((description, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description {index + 1}:
            </label>
            <textarea
              value={description}
              onChange={(e) => handleDescriptionChange(index, e.target.value)}
              placeholder={`Enter description ${index + 1}`}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md resize-y text-sm"
            />
            <button
              type="button"
              onClick={() => removeDescription(index)}
              className="mt-2 inline-block bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition"
            >
              Remove Description
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addDescription}
          className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition"
        >
          Add Description
        </button>
      </div>

      {/* Service Box Titles */}
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <h3 className="text-lg font-medium text-gray-700">
          Service Box Titles
        </h3>
        {formData.servicesBoxTitles.map((title, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Service {index + 1} Title:
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleBoxTitleChange(index, e.target.value)}
              placeholder={`Enter title for service ${index + 1}`}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
            <button
              type="button"
              onClick={() => removeBoxTitle(index)}
              className="mt-2 inline-block bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition"
            >
              Remove Title
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addBoxTitle}
          className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition"
        >
          Add Service Title
        </button>
      </div>

      {/* Service Box Descriptions */}
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <h3 className="text-lg font-medium text-gray-700">
          Service Box Descriptions
        </h3>
        {formData.servicesBoxDescriptions.map((description, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Service {index + 1} Description:
            </label>
            <textarea
              value={description}
              onChange={(e) =>
                handleBoxDescriptionChange(index, e.target.value)
              }
              placeholder={`Enter description for service ${index + 1}`}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md resize-y text-sm"
            />
            <button
              type="button"
              onClick={() => removeBoxDescription(index)}
              className="mt-2 inline-block bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition"
            >
              Remove Description
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addBoxDescription}
          className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition"
        >
          Add Service Description
        </button>
      </div>

      {/* Submit */}
      <div className="text-right">
        <button
          type="submit"
          className="bg-green-500 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-green-600 transition"
        >
          Update Services Section
        </button>
      </div>
    </form>
  );
};

export default ServicesEditor;
