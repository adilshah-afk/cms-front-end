import React, { useEffect, useState } from "react";
import axios from "axios";
import NavbarEditor from "./NavbarEditor";
import HomeSectionEditor from "./HomeSectionEditor";
import AboutUsEditor from "./AboutUsEditor";
import ServicesEditor from "./ServicesEditor";
import OurPartnerEditor from "./OurPartnerEditor";
import ContactUsEditor from "./ContactUsEditor";
import FooterEditor from "./FooterEditor";
import JobEditor from "./JobEditor";

const AdminPage = () => {
  const [message, setMessage] = useState("Checking access...");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("navbar");

  document.title = "Admin Panel";

  const tabs = [
    { id: "navbar", label: "Navbar", component: <NavbarEditor /> },
    { id: "home", label: "Home Section", component: <HomeSectionEditor /> },
    { id: "about", label: "About Us", component: <AboutUsEditor /> },
    { id: "services", label: "Services", component: <ServicesEditor /> },
    { id: "contact-us", label: "Contact Us", component: <ContactUsEditor /> },
    {
      id: "our-partner",
      label: "Our Partner",
      component: <OurPartnerEditor />,
    },
    { id: "footer", label: "Footer", component: <FooterEditor /> },
    { id: "job", label: "Jobs", component: <JobEditor /> },
  ];

  useEffect(() => {
    axios
      .get("http://localhost:3000/admin", { withCredentials: true })
      .then((res) => {
        setMessage(res.data.message);
        setIsAuthenticated(true);
      })
      .catch((err) => {
        setMessage("Access denied. You are not authorized to view this page.");
        setIsAuthenticated(false);
        console.error("Authentication failed:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
        }}
      >
        <p>Checking access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1 style={{ color: "#dc3545", marginBottom: "20px" }}>
          Access Denied
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#666",
            marginBottom: "30px",
            maxWidth: "500px",
          }}
        >
          {message}
        </p>
        <div
          style={{
            padding: "15px 25px",
            backgroundColor: "#f8f9fa",
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            color: "#495057",
          }}
        >
          Please log in with valid credentials to access the admin panel.
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div
        style={{
          backgroundColor: "#d4edda",
          border: "1px solid #c3e6cb",
          borderRadius: "8px",
          padding: "15px",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ color: "#155724", marginBottom: "10px" }}>
          Admin Dashboard
        </h1>
        <p style={{ color: "#155724", margin: "0" }}>{message}</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border border-gray-300 rounded-t-xl mb-0">
        <div className="flex border-b border-gray-300">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-base cursor-pointer transition-all duration-300
          ${
            activeTab === tab.id
              ? "border-b-blue-500 text-blue-500 font-bold rounded-t-xl border-b-0"
              : "text-gray-700 hover:bg-gray-100 border-b border-transparent"
          }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-gray-300 border-t-0 rounded-b-xl p-8 shadow-sm min-h-[500px]">
        {tabs.find((tab) => tab.id === activeTab)?.component}
      </div>
    </div>
  );
};

export default AdminPage;
