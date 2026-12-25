import { useState } from "react";
import { useNavigate } from "react-router-dom";

  function Creators() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All Creators");
  const [search, setSearch] = useState("");

  const creators = [
    {
      name: "Aarav Sharma",
      niche: "Fashion Creator",
      category: "Fashion",
      location: "Mumbai",
      followers: "125K",
      rating: "4.9",
      price: "₹8K",
      image: "https://i.pravatar.cc/500?img=12"
    },
    {
      name: "Ishita Rao",
      niche: "Fashion Creator",
      category: "Fashion",
      location: "Jaipur",
      followers: "112K",
      rating: "4.8",
      price: "₹7K",
      image: "https://i.pravatar.cc/500?img=5"
    },
    {
      name: "Sana Malhotra",
      niche: "Fashion Creator",
      category: "Fashion",
      location: "Kolkata",
      followers: "76K",
      rating: "4.7",
      price: "₹5K",
      image: "https://i.pravatar.cc/500?img=25"
    },
    {
      name: "Devika Nair",
      niche: "Fashion Creator",
      category: "Fashion",
      location: "Chennai",
      followers: "143K",
      rating: "4.9",
      price: "₹9K",
      image: "https://i.pravatar.cc/500?img=49"
    },
    {
      name: "Neha Kapoor",
      niche: "Beauty Creator",
      category: "Beauty",
      location: "Delhi",
      followers: "89K",
      rating: "4.8",
      price: "₹6K",
      image: "https://i.pravatar.cc/500?img=47"
    },
    {
      name: "Mira Das",
      niche: "Beauty Creator",
      category: "Beauty",
      location: "Bengaluru",
      followers: "134K",
      rating: "4.9",
      price: "₹8K",
      image: "https://i.pravatar.cc/500?img=26"
    },
    {
      name: "Tanya Bhatia",
      niche: "Beauty Creator",
      category: "Beauty",
      location: "Lucknow",
      followers: "67K",
      rating: "4.7",
      price: "₹5K",
      image: "https://i.pravatar.cc/500?img=45"
    },
    {
      name: "Aditi Menon",
      niche: "Beauty Creator",
      category: "Beauty",
      location: "Kochi",
      followers: "101K",
      rating: "4.8",
      price: "₹7K",
      image: "https://i.pravatar.cc/500?img=29"
    },
    {
      name: "Ananya Patel",
      niche: "Food Creator",
      category: "Food",
      location: "Ahmedabad",
      followers: "98K",
      rating: "4.8",
      price: "₹7K",
      image: "https://i.pravatar.cc/500?img=44"
    },
    {
      name: "Arjun Verma",
      niche: "Food Creator",
      category: "Food",
      location: "Lucknow",
      followers: "118K",
      rating: "4.9",
      price: "₹8K",
      image: "https://i.pravatar.cc/500?img=14"
    },
    {
      name: "Meera Kulkarni",
      niche: "Food Creator",
      category: "Food",
      location: "Pune",
      followers: "84K",
      rating: "4.7",
      price: "₹6K",
      image: "https://i.pravatar.cc/500?img=31"
    },
    {
      name: "Rohan Iyer",
      niche: "Food Creator",
      category: "Food",
      location: "Hyderabad",
      followers: "152K",
      rating: "4.8",
      price: "₹9K",
      image: "https://i.pravatar.cc/500?img=8"
    },
    {
      name: "Riya Mehta",
      niche: "Travel Creator",
      category: "Travel",
      location: "Pune",
      followers: "156K",
      rating: "4.9",
      price: "₹10K",
      image: "https://i.pravatar.cc/500?img=32"
    },
    {
      name: "Nikhil Sethi",
      niche: "Travel Creator",
      category: "Travel",
      location: "Goa",
      followers: "188K",
      rating: "4.9",
      price: "₹11K",
      image: "https://i.pravatar.cc/500?img=3"
    },
    {
      name: "Kavya Reddy",
      niche: "Travel Creator",
      category: "Travel",
      location: "Mysore",
      followers: "105K",
      rating: "4.8",
      price: "₹8K",
      image: "https://i.pravatar.cc/500?img=38"
    },
    {
      name: "Adil Khan",
      niche: "Travel Creator",
      category: "Travel",
      location: "Srinagar",
      followers: "229K",
      rating: "4.9",
      price: "₹13K",
      image: "https://i.pravatar.cc/500?img=60"
    },
    {
      name: "Kabir Joshi",
      niche: "Tech Creator",
      category: "Tech",
      location: "Bangalore",
      followers: "210K",
      rating: "4.7",
      price: "₹12K",
      image: "https://i.pravatar.cc/500?img=11"
    },
    {
      name: "Manav Shah",
      niche: "Tech Creator",
      category: "Tech",
      location: "Mumbai",
      followers: "164K",
      rating: "4.8",
      price: "₹10K",
      image: "https://i.pravatar.cc/500?img=17"
    },
    {
      name: "Simran Kaur",
      niche: "Tech Creator",
      category: "Tech",
      location: "Chandigarh",
      followers: "92K",
      rating: "4.7",
      price: "₹7K",
      image: "https://i.pravatar.cc/500?img=48"
    },
    {
      name: "Yash Thakur",
      niche: "Tech Creator",
      category: "Tech",
      location: "Noida",
      followers: "276K",
      rating: "4.9",
      price: "₹15K",
      image: "https://i.pravatar.cc/500?img=56"
    },
    {
      name: "Vivaan Singh",
      niche: "Fitness Creator",
      category: "Fitness",
      location: "Hyderabad",
      followers: "175K",
      rating: "4.9",
      price: "₹9K",
      image: "https://i.pravatar.cc/500?img=13"
    },
    {
      name: "Pooja Deshmukh",
      niche: "Fitness Creator",
      category: "Fitness",
      location: "Nagpur",
      followers: "121K",
      rating: "4.8",
      price: "₹7K",
      image: "https://i.pravatar.cc/500?img=36"
    },
    {
      name: "Rajat Kapoor",
      niche: "Fitness Creator",
      category: "Fitness",
      location: "Delhi",
      followers: "198K",
      rating: "4.9",
      price: "₹11K",
      image: "https://i.pravatar.cc/500?img=51"
    },
    {
      name: "Nandini Bose",
      niche: "Fitness Creator",
      category: "Fitness",
      location: "Kolkata",
      followers: "73K",
      rating: "4.7",
      price: "₹6K",
      image: "https://i.pravatar.cc/500?img=43"
    }
  ];

  const categories = [
    "All Creators",
    "Fashion",
    "Beauty",
    "Food",
    "Travel",
    "Tech",
    "Fitness"
  ];

  const filteredCreators = creators.filter((creator) => {
    const categoryMatch =
      selectedCategory === "All Creators" ||
      creator.category === selectedCategory;

    const searchMatch =
      creator.name.toLowerCase().includes(search.toLowerCase()) ||
      creator.niche.toLowerCase().includes(search.toLowerCase()) ||
      creator.location.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <section className="creators-page" id="creators">

      <div className="creators-header">
        <span className="page-label">DISCOVER CREATORS</span>

        <h1>Find creators that fit your brand.</h1>

        <p>
          Explore talented creators and find the right match
          for your next campaign.
        </p>
      </div>

      <div className="creator-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search by name, niche or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button>Search</button>
      </div>

      <div className="creator-filters">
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

      <div className="creators-grid">
        {filteredCreators.map((creator, index) => (
          <div className="creator-card" key={index}>

            <div className="creator-photo">
              <img
                src={creator.image}
                alt={creator.name}
              />

              <div className="verified-badge">✓</div>
            </div>

            <div className="creator-card-content">

              <div className="creator-name-row">
                <div>
                  <h3>{creator.name}</h3>
                  <p>{creator.niche}</p>
                </div>

                <span className="rating">
                  ★ {creator.rating}
                </span>
              </div>

              <p className="creator-location">
                📍 {creator.location}
              </p>

              <div className="creator-stats">
                <div>
                  <strong>{creator.followers}</strong>
                  <span>Followers</span>
                </div>

                <div>
                  <strong>{creator.price}</strong>
                  <span>Starting</span>
                </div>
              </div>

              <button
                className="profile-btn"
                onClick={() => navigate("/creator-profile")}
              >
                View Profile →
              </button>

            </div>
          </div>
        ))}
      </div>

      {filteredCreators.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "30px" }}>
          No creators found.
        </p>
      )}

    </section>
  );
}

export default Creators;