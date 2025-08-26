import React, { useEffect, useState } from "react";
import axios from "axios";

const NavbarEditor = () => {
  const [formData, setFormData] = useState({
    logo: "",
    navLinks: [],
    contactButtonText: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  document.title = "Admin Panel - Navbar Editor";

  // Fetch existing navbar data
  useEffect(() => {
    const fetchNavbarData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/landing-page/navbar"
        );

        const data = response.data?.navbar || response.data;

        if (data) {
          const navLinks = Array.isArray(data.navLinks) ? data.navLinks : [];

          const newFormData = {
            logo: data.logo || "",
            navLinks: navLinks.map((link) => ({
              text: link.text || "",
              href: link.href || "",
            })),
            contactButtonText: data.contactButtonText || "",
          };

          setFormData(newFormData);
        } else {
          setError("No navbar data found");
        }
      } catch (error) {
        console.error("Failed to fetch navbar data:", error);
        setError(`Failed to fetch data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchNavbarData();
  }, []);

  const handleNavLinkChange = (index, key, value) => {
    const updatedLinks = [...formData.navLinks];
    updatedLinks[index][key] = value;
    setFormData({ ...formData, navLinks: updatedLinks });
  };

  const addNavLink = () => {
    setFormData({
      ...formData,
      navLinks: [...formData.navLinks, { text: "", href: "" }],
    });
  };

  const removeNavLink = (index) => {
    const updatedLinks = [...formData.navLinks];
    updatedLinks.splice(index, 1);
    setFormData({ ...formData, navLinks: updatedLinks });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:3000/navbar-update",
        formData
      );
      console.log("Update response:", response);
      alert("Navbar updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update navbar.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">Navbar Editor</h2>

        {/* Logo Input */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Logo:
          </label>
          <input
            type="text"
            value={formData.logo}
            onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
            placeholder="Enter logo text or URL"
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Navigation Links */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Navigation Links:
          </label>
          {formData.navLinks.map((link, index) => (
            <div key={index} className="flex flex-col mb-4 space-y-1">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={link.text}
                  onChange={(e) =>
                    handleNavLinkChange(index, "text", e.target.value)
                  }
                  placeholder={`Link ${index + 1} Text`}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={link.href}
                  onChange={(e) =>
                    handleNavLinkChange(index, "href", e.target.value)
                  }
                  placeholder="Href"
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => removeNavLink(index)}
                  className="bg-red-600 text-white text-sm px-3 py-2 rounded-md cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addNavLink}
            className="cursor-pointer text-sm px-4 py-1 bg-gray-200/30 text-gray-800 border border-gray-300/30 rounded-md backdrop-blur-md hover:bg-gray-300/40 transition duration-200 shadow"
          >
            Add Link
          </button>
        </div>

        {/* Contact Button Text */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Contact Button Text:
          </label>
          <input
            type="text"
            value={formData.contactButtonText}
            onChange={(e) =>
              setFormData({ ...formData, contactButtonText: e.target.value })
            }
            placeholder="Enter contact button text"
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="cursor-pointer px-6 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition duration-200"
        >
          Update Navbar
        </button>
      </form>
    </div>
  );
};

export default NavbarEditor;
