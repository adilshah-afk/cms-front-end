import React from "react";
import { useState, useEffect } from "react";

function ContactUs() {
  const [contactUs, setContactUs] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/landing-page/contact"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setContactUs(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="contact max-w-300 mx-auto my-20">
      <div className="heading-text text-center">
        <p className="small-text">{contactUs?.heading?.[0]}</p>
        <h1 className="text-4xl my-5 font-bold">{contactUs?.heading?.[1]}</h1>
      </div>
      <div className="boxes flex justify-between">
        <div className="location flex-1 mr-20 px-10 py-15 rounded-2xl">
          <div className="py-2">
            <h3 className="text-xl font-medium pb-2">
              {contactUs?.content?.[0]}
            </h3>
            <p>
              <ion-icon name="location-outline"></ion-icon>
              {contactUs?.content?.[1]}
            </p>
          </div>
          <div className="py-2">
            <h3 className="text-xl font-medium pb-2">
              {contactUs?.content?.[2]}
            </h3>
            <p>
              <ion-icon name="logo-whatsapp"></ion-icon>
              {contactUs?.content?.[3]}
            </p>
            <p>
              <ion-icon name="mail-outline"></ion-icon>
              {contactUs?.content?.[4]}
            </p>
          </div>
          <div className="py-2">
            <h3 className="text-xl font-medium pb-2">
              {contactUs?.content?.[5]}
            </h3>
            <p>{contactUs?.content?.[6]}</p>
          </div>
        </div>
        <div className="contact-form flex-1">
          <div className="input-boxes flex">
            <div className="input-box-1">
              <div className="input-field">
                <label htmlFor="">Your Name</label>
                <input
                  className="w-70 mr-10 border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  type="text"
                  placeholder="Ex. Saleem Akram"
                />
              </div>
              <div className="input-field  py-2">
                <label htmlFor="">Email</label>
                <input
                  className="w-70 border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  type="email"
                  placeholder="example@site.com"
                />
              </div>
            </div>
            <div className="input-box-2">
              <div className="input-field">
                <label htmlFor="">Phone</label>
                <input
                  className="w-70 mr-10  border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  type="number"
                  placeholder="Enter Phone Number"
                />
              </div>
              <div className="input-field py-2">
                <label htmlFor="">Subject</label>
                <input
                  className="w-70 border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  type="text"
                  placeholder="Enter the purpose"
                />
              </div>
            </div>
          </div>
          <div className="input-field">
            <label htmlFor="">Your message</label>
            <textarea
              className="w-150 h-32 p-4 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your message here"
            />
          </div>
          <button className="px-4 py-2 my-5 btn text-white rounded hover:bg-blue-700">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
