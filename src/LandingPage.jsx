import React from "react";
import { MainSection } from "./Pages/MainSection";
import { AboutUs } from "./Pages/AboutUs";
import { OurServices } from "./Pages/OurServices";
import Footer from "./Pages/Footer";
import OurPartner from "./Pages/OurPartner";
import ContactUs from "./Pages/ContactUs";
import Insight from "./Pages/Insight";
import { Navbar } from "./Pages/Navbar";
import { Helmet } from "react-helmet";

function LandingPage() {
  // document.title = "Bitech PVT Limited";

  return (
    <div>
      <Helmet>
        <title>Bitech PVT Limited</title>
        <meta
          name="description"
          content="This is the description for Bitech, it is a beautiful organization where people are very good and polite, they do not fight with eact because they do take care of each other all the time. "
        />
        <meta property="og:title" content="No reason just bloody testing." />
        <meta
          property="og:description"
          content="Just an another meta tag which i wanted to add here for no reason."
        />
      </Helmet>
      <Navbar />
      <MainSection />
      <AboutUs />
      <Insight />
      <OurServices />
      <ContactUs />
      <OurPartner />
      <Footer />
    </div>
  );
}

export default LandingPage;
