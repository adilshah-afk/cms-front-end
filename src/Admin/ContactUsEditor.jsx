import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

function ContactUsEditor() {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Contact Us Editor";

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/contact"
        );

        // // Debug: Log the entire response
        // console.log("Full API Response:", response);
        // console.log("Response Data:", response.data);

        // Try different possible data structures
        let data = response.data?.contactUs || response.data;

        // console.log("Extracted Data:", data);

        if (data) {
          let heading = [];
          let content = [];
          if (Array.isArray(data.heading)) {
            heading = data.heading;
          } else if (data.heading && typeof data.heading === "object") {
            heading = Object.values(data.heading);
          }

          if (Array.isArray(data.conten)) {
            content = data.content;
          } else if (data.content && typeof data.content === "object") {
            content = Object.values(data.content);
          }

          const newFormData = {
            heading: heading,
            content: content,
          };
          setFormData(newFormData);
        } else {
          console.warn("No contact us data found in response");
          setError("No contact us data found");
        }
      } catch (error) {
        console.error("Failed to fetch contact us data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchContactData();
  }, []);

  const handleHeadingChange = (index, value) => {
    const heading = [...formData.heading];
    heading[index] = value;
    setFormData({ ...formData, heading: heading });
  };

  const handleContentChange = (index, value) => {
    const content = [...formData.content];
    content[index] = value;
    setFormData({ ...formData, content: content });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // console.log(formData);
    try {
      //   console.log("Submitting form data:", formData);
      const response = await axios.put(
        "http://localhost:3000/contact-update",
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
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Contact Us Editor
        </h2>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Headings:
          </label>
          {formData.heading && formData.heading.length > 0 ? (
            formData.heading.map((link, index) => (
              <div key={index} className="flex items-center mb-2 space-x-2">
                <input
                  type="text"
                  value={link || ""}
                  onChange={(e) => handleHeadingChange(index, e.target.value)}
                  placeholder={`Link ${index + 1}`}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 mb-2">No headings found</p>
          )}
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Contact:
          </label>
          {formData.content && formData.content.length > 0 ? (
            formData.content.map((link, index) => (
              <div key={index} className="flex items-center mb-2 space-x-2">
                <input
                  type="text"
                  value={link || ""}
                  onChange={(e) => handleContentChange(index, e.target.value)}
                  placeholder={`Link ${index + 1}`}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 mb-2">No Content found</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="cursor-pointer px-6 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition duration-200"
        >
          Update Contact Us Section
        </button>
      </form>
    </div>
  );
}

export default ContactUsEditor;
