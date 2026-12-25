import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./style.css";

import Navbar from "./components/Navbar";
import Creators from "./components/Creators";
import Campaigns from "./components/Campaigns";
import Login from "./components/Login";
import Signup from "./components/Signup";
import CreatorProfile from "./components/CreatorProfile";
import CampaignDetails from "./components/CampaignDetails";
import Booking from "./components/Booking";
import Payment from "./components/Payment";
import CreatorDashboard from "./components/CreatorDashboard";
import BrandDashboard from "./components/BrandDashboard";
import CreateCampaign from "./components/CreateCampaign";

import heroimg from "./assets/heroimg.png";


function Home() {

  const scrollToCreators = () => {
    document.getElementById("creators")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const scrollToCampaigns = () => {
    document.getElementById("campaigns")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <main id="home">

      {/* ================= HERO SECTION ================= */}
      <section className="brandlink-hero">

        <div className="hero-overlay"></div>

        {/* HERO CONTENT */}
        <div className="hero-content-new">

          <span className="hero-small-text">
            CONNECT&nbsp;&nbsp;•&nbsp;&nbsp;COLLABORATE&nbsp;&nbsp;•&nbsp;&nbsp;CREATE
          </span>

          <h1>
            Brands & Creators.
            <br />
            <span>Better Together.</span>
          </h1>

          <p>
            Discover amazing creators, exciting campaigns
            and turn your ideas into real impact.
          </p>

          {/* SEARCH BAR */}
          <div className="hero-search">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search creators, campaigns..."
              onFocus={scrollToCreators}
            />

            <button onClick={scrollToCreators}>
              →
            </button>

          </div>

          {/* HERO BUTTONS */}
          <div className="hero-actions">

            <button
              className="hero-explore-btn"
              onClick={scrollToCreators}
            >
              Explore Creators →
            </button>

            <button
              className="hero-campaign-btn"
              onClick={() => {
                window.location.href = "/create-campaign";
              }}
            >
              Create Campaign
            </button>

          </div>

        </div>


        {/* CREATOR IMAGE */}
        <img
          className="hero-creator-image"
          src={heroimg}
          alt="Creator with camera"
        />


        {/* FLOATING HANDWRITTEN TEXT */}
        <div className="hero-floating-text">

          <span>Create</span>

          <span>Collaborate</span>

          <span>Grow</span>

          <small>♡</small>

        </div>

      </section>


      {/* ================= POPULAR CATEGORIES ================= */}
      <section className="popular-categories">

        <div className="popular-title">
          Popular Categories
        </div>

        <div className="category-pills">

          <button onClick={scrollToCreators}>
            <span>👗</span>
            Fashion
          </button>

          <button onClick={scrollToCreators}>
            <span>💄</span>
            Beauty
          </button>

          <button onClick={scrollToCreators}>
            <span>🍜</span>
            Food
          </button>

          <button onClick={scrollToCreators}>
            <span>✈️</span>
            Travel
          </button>

          <button onClick={scrollToCreators}>
            <span>💻</span>
            Tech
          </button>

          <button onClick={scrollToCreators}>
            <span>🏋️</span>
            Fitness
          </button>

        </div>

      </section>


      {/* ================= STATS ================= */}
      <section className="home-stats-new">

        <div>
          <strong>1,200+</strong>
          <span>Creators</span>
        </div>

        <div>
          <strong>350+</strong>
          <span>Campaigns</span>
        </div>

        <div>
          <strong>4.8/5</strong>
          <span>Average Rating</span>
        </div>

        <div>
          <strong>50+</strong>
          <span>Categories</span>
        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}
      <section className="how-section-new">

        <div className="section-heading-new">

          <span>
            HOW BRANDLINK WORKS
          </span>

          <h2>
            From discovery to
            <br />
            <em>collaboration.</em>
          </h2>

          <p>
            Everything you need to create meaningful
            brand and creator partnerships.
          </p>

        </div>


        <div className="steps-new">

          <div className="step-new">

            <span>01</span>

            <h3>
              Discover
            </h3>

            <p>
              Find creators based on their niche,
              location and audience.
            </p>

          </div>


          <div className="step-new">

            <span>02</span>

            <h3>
              Collaborate
            </h3>

            <p>
              Create campaigns and connect with
              creators who fit your brand.
            </p>

          </div>


          <div className="step-new">

            <span>03</span>

            <h3>
              Grow
            </h3>

            <p>
              Manage collaborations and build
              long-term partnerships.
            </p>

          </div>

        </div>

      </section>


      {/* ================= CREATORS ================= */}
      <Creators />


      {/* ================= CAMPAIGNS ================= */}
      <Campaigns />


      {/* ================= ABOUT ================= */}
      <section
        className="about-section-new"
        id="about"
      >

        <span>
          ABOUT BRANDLINK
        </span>

        <h2>
          Where brands meet
          <br />
          the right creators.
        </h2>

        <p>
          BrandLink makes creator collaborations simple by helping
          brands discover creators, launch campaigns and build
          meaningful partnerships from one platform.
        </p>

        <button onClick={scrollToCreators}>
          Explore BrandLink →
        </button>

      </section>

    </main>
  );
}


/* ================= MAIN APP ================= */

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>

      {/* NAVBAR */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />


      {/* ROUTES */}
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />


        {/* AUTH */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />


        {/* CREATOR */}
        <Route
          path="/creator-profile"
          element={<CreatorProfile />}
        />

        <Route
          path="/creator-dashboard"
          element={<CreatorDashboard />}
        />


        {/* CAMPAIGN */}
        <Route
          path="/campaign-details"
          element={<CampaignDetails />}
        />

        <Route
          path="/create-campaign"
          element={<CreateCampaign />}
        />


        {/* BOOKING & PAYMENT */}
        <Route
          path="/booking"
          element={<Booking />}
        />

        <Route
          path="/payment"
          element={<Payment />}
        />


        {/* BRAND */}
        <Route
          path="/brand-dashboard"
          element={<BrandDashboard />}
        />

      </Routes>

    </div>
  );
}


export default App;