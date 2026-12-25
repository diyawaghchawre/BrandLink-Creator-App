import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Campaigns() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] =
    useState("All Campaigns");

  const campaigns = [
    {
      title: "Summer Fashion Campaign",
      category: "Fashion",
      budget: "₹25,000",
      duration: "2 Weeks",
      creators: "3 Creators",
      location: "Remote"
    },
    {
      title: "New Product Launch",
      category: "Beauty",
      budget: "₹40,000",
      duration: "3 Weeks",
      creators: "5 Creators",
      location: "Mumbai"
    },
    {
      title: "Food Brand Promotion",
      category: "Food",
      budget: "₹18,000",
      duration: "10 Days",
      creators: "2 Creators",
      location: "Pune"
    },
    {
      title: "Tech Review Campaign",
      category: "Technology",
      budget: "₹35,000",
      duration: "2 Weeks",
      creators: "4 Creators",
      location: "Remote"
    },
    {
      title: "Travel Experience Campaign",
      category: "Travel",
      budget: "₹50,000",
      duration: "1 Month",
      creators: "3 Creators",
      location: "Goa"
    },
    {
      title: "Fitness Product Campaign",
      category: "Fitness",
      budget: "₹22,000",
      duration: "2 Weeks",
      creators: "2 Creators",
      location: "Delhi"
    }
  ];

  const categories = [
    "All Campaigns",
    "Fashion",
    "Beauty",
    "Food",
    "Travel",
    "Technology",
    "Fitness"
  ];

  const filteredCampaigns =
    selectedCategory === "All Campaigns"
      ? campaigns
      : campaigns.filter(
          (campaign) =>
            campaign.category === selectedCategory
        );

  return (
    <section className="campaigns-page" id="campaigns">

      <div className="campaigns-header">
        <span className="page-label">
          EXPLORE CAMPAIGNS
        </span>

        <h1>Find campaigns made for creators.</h1>

        <p>
          Discover exciting brand campaigns and collaborate
          on projects that match your skills and niche.
        </p>
      </div>

      <div className="campaign-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "active-filter"
                : ""
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="campaigns-grid">

        {filteredCampaigns.map((campaign, index) => (
          <div
            className="campaign-item"
            key={index}
          >

            <div className="campaign-top">
              <span className="campaign-category">
                {campaign.category}
              </span>

              <span className="open-status">
                ● Open
              </span>
            </div>

            <h3>{campaign.title}</h3>

            <p className="campaign-description">
              Looking for talented creators to collaborate
              with our upcoming brand campaign.
            </p>

            <div className="campaign-details">

              <div>
                <span>Budget</span>
                <strong>{campaign.budget}</strong>
              </div>

              <div>
                <span>Duration</span>
                <strong>{campaign.duration}</strong>
              </div>

              <div>
                <span>Creators</span>
                <strong>{campaign.creators}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{campaign.location}</strong>
              </div>

            </div>

            <button
              className="campaign-view-btn"
              onClick={() =>
                navigate("/campaign-details")
              }
            >
              View Campaign →
            </button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Campaigns;