import React, { useEffect, useState } from "react";
import axios from "axios";

const AboutUsEditor = () => {
  const [formData, setFormData] = useState({
    aboutTitle: "",
    experience: {
      time: "",
      description: "",
    },
    rewards: {
      count: 0,
      description: "",
    },
    projects: {
      count: 0,
      description: "",
    },
    aboutImage: "",
    aboutDescription: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - About Us Editor";

  // Fetch existing about us data
  useEffect(() => {
    const fetchAboutUsData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/about-us"
        );

        const data = response.data?.aboutUs || response.data;

        if (data) {
          setFormData({
            aboutTitle: data.aboutTitle || "",
            experience: {
              time: data.experience?.time || "",
              description: data.experience?.description || "",
            },
            rewards: {
              count: data.rewards?.count || 0,
              description: data.rewards?.description || "",
            },
            projects: {
              count: data.projects?.count || 0,
              description: data.projects?.description || "",
            },
            aboutImage: data.aboutImage || "",
            aboutDescription: data.aboutDescription || "",
          });
        }
      } catch (error) {
        console.error("Failed to fetch about us data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutUsData();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNestedInputChange = (section, field, value) => {
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [field]: value,
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:3000/about-us-update",
        formData
      );
      console.log(response);
      alert("About Us section updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update About Us section.");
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
        About Us Section Editor
      </h2>

      {/* About Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          About Title:
        </label>
        <input
          type="text"
          value={formData.aboutTitle}
          onChange={(e) => handleInputChange("aboutTitle", e.target.value)}
          placeholder="Enter about us title"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm"
        />
      </div>

      {/* Experience Section */}
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <h3 className="text-lg font-medium text-gray-700">
          Experience Section
        </h3>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Time Period:
          </label>
          <input
            type="text"
            value={formData.experience.time}
            onChange={(e) =>
              handleNestedInputChange("experience", "time", e.target.value)
            }
            placeholder="e.g., 9+ years"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Description:
          </label>
          <input
            type="text"
            value={formData.experience.description}
            onChange={(e) =>
              handleNestedInputChange(
                "experience",
                "description",
                e.target.value
              )
            }
            placeholder="Experience description"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
      </div>

      {/* Rewards Section */}
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <h3 className="text-lg font-medium text-gray-700">Rewards Section</h3>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Count:</label>
          <input
            type="number"
            value={formData.rewards.count}
            onChange={(e) =>
              handleNestedInputChange(
                "rewards",
                "count",
                parseInt(e.target.value) || 0
              )
            }
            placeholder="Number of rewards"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Description:
          </label>
          <input
            type="text"
            value={formData.rewards.description}
            onChange={(e) =>
              handleNestedInputChange("rewards", "description", e.target.value)
            }
            placeholder="Rewards description"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
      </div>

      {/* Projects Section */}
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <h3 className="text-lg font-medium text-gray-700">Projects Section</h3>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Count:</label>
          <input
            type="number"
            value={formData.projects.count}
            onChange={(e) =>
              handleNestedInputChange(
                "projects",
                "count",
                parseInt(e.target.value) || 0
              )
            }
            placeholder="Number of projects"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Description:
          </label>
          <input
            type="text"
            value={formData.projects.description}
            onChange={(e) =>
              handleNestedInputChange("projects", "description", e.target.value)
            }
            placeholder="Projects description"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>
      </div>

      {/* About Image URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          About Image URL:
        </label>
        <input
          type="text"
          value={formData.aboutImage}
          onChange={(e) => handleInputChange("aboutImage", e.target.value)}
          placeholder="Enter image URL or path"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200 text-sm"
        />
      </div>

      {/* About Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          About Description:
        </label>
        <textarea
          value={formData.aboutDescription}
          onChange={(e) =>
            handleInputChange("aboutDescription", e.target.value)
          }
          placeholder="Enter detailed about us description"
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded-md resize-y text-sm"
        />
      </div>

      {/* Submit Button */}
      <div className="text-right">
        <button
          type="submit"
          className="bg-green-500 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-green-600 transition"
        >
          Update About Us Section
        </button>
      </div>
    </form>
  );
};

export default AboutUsEditor;
