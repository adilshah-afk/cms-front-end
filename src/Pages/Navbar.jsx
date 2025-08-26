import { useState, useEffect } from "react";

export const Navbar = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/navbar"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Failed to fetch navbar data:", error);
      }
    };

    fetchData();
  }, []);

  if (!data) return null; // or show a loading indicator

  return (
    <nav className="navbar">
      <div className="nav-inner-container">
        <h3 className="logo">{data.logo}</h3>
        <ul className="nav-links">
          {data.navLinks.map((link, index) => (
            <li key={index}>
              <a href={link.href}>{link.text}</a>
            </li>
          ))}
        </ul>
        <button className="nav-button btn">{data.contactButtonText}</button>
      </div>
    </nav>
  );
};
