import { useState, useEffect } from "react";

function Footer() {
  const [footer, setFooter] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/footer"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setFooter(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-gray-200 py-20 footer">
      <div className="flex max-w-300 mx-auto justify-around">
        <div className="intro flex-1 mr-20">
          <h1 className="text-xl font-semibold">{footer?.intro?.[0]}</h1>
          <p>{footer?.intro?.[1]}</p>
          <div className="links">
            <ul className="flex justify-between w-30 my-3">
              <li>
                <ion-icon name="logo-facebook"></ion-icon>
              </li>
              <li>
                <ion-icon name="logo-linkedin"></ion-icon>
              </li>
              <li>
                <ion-icon name="logo-instagram"></ion-icon>
              </li>
              <li>
                <ion-icon name="logo-twitter"></ion-icon>
              </li>
            </ul>
          </div>
        </div>

        <div className="useful-links  flex-1">
          <h2 className="text-xl font-semibold">{footer?.usefulLinks?.[0]}</h2>
          <ul>
            <li>{footer?.usefulLinks?.[1]}</li>
            <li>{footer?.usefulLinks?.[2]}</li>
            <li>{footer?.usefulLinks?.[3]}</li>
            <li>{footer?.usefulLinks?.[4]}</li>
            <li>{footer?.usefulLinks?.[5]}</li>
          </ul>
        </div>

        <div className="useful-links  flex-1">
          <h2 className="text-xl font-semibold">{footer?.ourServices?.[0]}</h2>
          <ul>
            <li>{footer?.ourServices?.[1]}</li>
            <li>{footer?.ourServices?.[2]}</li>
            <li>{footer?.ourServices?.[3]}</li>
            <li>{footer?.ourServices?.[4]}</li>
            <li>{footer?.ourServices?.[5]}</li>
            <li>{footer?.ourServices?.[6]}</li>
            <li>{footer?.ourServices?.[7]}</li>
            <li>{footer?.ourServices?.[8]}</li>
          </ul>
        </div>

        <div className="contact-us  flex-1">
          <h2 className="text-xl font-semibold">{footer?.contactUs?.[0]}</h2>
          <p>
            <ion-icon name="location-outline"></ion-icon>
            {footer?.contactUs?.[1]}
          </p>
          <p>
            <ion-icon name="logo-whatsapp"></ion-icon>
            {footer?.contactUs?.[2]}
          </p>
          <p>
            <ion-icon name="mail-outline"></ion-icon>
            {footer?.contactUs?.[3]}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
