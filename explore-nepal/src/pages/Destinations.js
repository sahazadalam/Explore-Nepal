import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Destinations.css';

const Destinations = () => {
  const [destinations] = useState([
    {
      id: 1,
      name: "Kathmandu Valley",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC51-2vi2VTkKNgtxowSYnp8GdOeN0Q_6vJA&s",
      description: "Explore ancient temples, palaces, and rich cultural heritage in the capital city.",
      highlights: ["Pashupatinath Temple", "Swayambhunath Stupa", "Durbar Square"],
      bestTime: "Oct-Dec",
      difficulty: "Easy",
      priceRange: "$",
      duration: "3-5 days"
    },
    {
      id: 2,
      name: "Pokhara",
      image: "https://mysticadventureholidays.com/_next/image?url=https%3A%2F%2Fmedia.app.mysticadventureholidays.com%2Fuploads%2Ffullbanner%2Fpokhara-socoal.webp&w=3840&q=75&dpl=dpl_BSGyvGUaym6Xx2QPXJQ4EnECwEvK",
      description: "Gateway to the Annapurna Circuit with stunning lakes and mountain views.",
      highlights: ["Phewa Lake", "World Peace Pagoda", "Davis Falls"],
      bestTime: "Sep-Nov",
      difficulty: "Easy",
      priceRange: "$",
      duration: "2-4 days"
    },
    {
      id: 3,
      name: "Mount Everest Base Camp",
      image: "https://www.thirdrockadventures.com/assets-back/images/blog/everest-base-camp-trek.jpg0BX.jpg",
      description: "Trek to the base of the world's highest peak for the ultimate adventure.",
      highlights: ["Lukla Flight", "Namche Bazaar", "Kala Patthar"],
      bestTime: "Mar-May, Sep-Nov",
      difficulty: "Challenging",
      priceRange: "$$$",
      duration: "12-14 days"
    },
    {
      id: 4,
      name: "Chitwan National Park",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6NLXgBhIIJFrAm6Q-9DSTS_AlNrQlPqAbwA&s",
      description: "Experience wildlife safari and jungle adventures in this UNESCO site.",
      highlights: ["Elephant Safari", "Rhino Spotting", "Tharu Culture"],
      bestTime: "Oct-Mar",
      difficulty: "Easy",
      priceRange: "$$",
      duration: "2-3 days"
    },
    {
      id: 5,
      name: "Lumbini",
      image: "https://www.itournepal.com/images/mayadevi-lumbini.jpg",
      description: "Birthplace of Lord Buddha and a spiritual sanctuary for peace seekers.",
      highlights: ["Maya Devi Temple", "Peace Flame", "Monasteries"],
      bestTime: "Oct-Mar",
      difficulty: "Easy",
      priceRange: "$",
      duration: "1-2 days"
    },
    {
      id: 6,
      name: "Annapurna Circuit",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvWpKOwRjsFrtrs5MQ5M1BWdwTeguPQ6mYCw&s",
      description: "One of the world's best treks through diverse landscapes and cultures.",
      highlights: ["Thorong La Pass", "Manang Valley", "Muktinath"],
      bestTime: "Mar-May, Sep-Nov",
      difficulty: "Moderate",
      priceRange: "$$",
      duration: "15-20 days"
    },
    {
      id: 7,
      name: "Nagarkot",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-osraNxMcxUyvabbNQGxBRAmln_ToLi8Bag&s",
      description: "Scenic hill station offering panoramic Himalayan sunrise views.",
      highlights: ["Sunrise Views", "Hiking Trails", "Mountain Panoramas"],
      bestTime: "Oct-May",
      difficulty: "Easy",
      priceRange: "$",
      duration: "1-2 days"
    },
    {
      id: 8,
      name: "Bhaktapur Durbar Square",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQjgMID_4D9_FLNHo-c9Bi1xw5LWnfQNykZg&s",
      description: "Medieval city with exquisite architecture and traditional culture.",
      highlights: ["55 Window Palace", "Nyatapola Temple", "Pottery Square"],
      bestTime: "Year-round",
      difficulty: "Easy",
      priceRange: "$",
      duration: "1 day"
    },
    {
      id: 9,
      name: "Langtang Valley",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdYOUvJu81Zou92ViduNF5e9IFkhR5luw41A&s",
      description: "Beautiful trekking region close to Kathmandu with Tibetan culture.",
      highlights: ["Langtang Village", "Kyanjin Gompa", "Langtang Lirung"],
      bestTime: "Mar-May, Sep-Nov",
      difficulty: "Moderate",
      priceRange: "$$",
      duration: "7-10 days"
    },
    {
      id: 10,
      name: "Rara Lake",
      image: "https://wildernessexcursion.com/_next/image?url=https%3A%2F%2Fmedia.app.wildernessexcursion.com%2Fuploads%2Ffullbanner%2Frara-lake.webp&w=3840&q=75&dpl=dpl_EUqKjAgXH3WGXY5PBxjEBnrhaJ5N",
      description: "Nepal's largest lake nestled in the remote wilderness of Karnali.",
      highlights: ["Crystal Clear Water", "Wildlife", "Remote Beauty"],
      bestTime: "Sep-Nov, Apr-May",
      difficulty: "Moderate",
      priceRange: "$$",
      duration: "10-12 days"
    },
    {
      id: 11,
      name: "Bandipur",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/5e/89/62/caption.jpg?w=800&h=800&s=1",
      description: "Preserved medieval town with Newari architecture and mountain views.",
      highlights: ["Siddha Cave", "Tundikhel", "Traditional Houses"],
      bestTime: "Year-round",
      difficulty: "Easy",
      priceRange: "$",
      duration: "1-2 days"
    },
    {
      id: 12,
      name: "Ilam",
      image: "https://media-cdn.tripadvisor.com/media/photo-c/1280x250/11/fe/70/8f/breathtaking-view-of.jpg",
      description: "Tea gardens and lush hills in eastern Nepal's scenic landscape.",
      highlights: ["Tea Estates", "Mai Pokhari", "Sandakpur"],
      bestTime: "Mar-May, Sep-Nov",
      difficulty: "Easy",
      priceRange: "$",
      duration: "2-3 days"
    },
    {
      id: 13,
      name: "Mustang",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwfjPY3_xGRgUYU0-VtY-PRbZCuCsM0ZKFOw&s",
      description: "Ancient kingdom with Tibetan culture and dramatic desert landscapes.",
      highlights: ["Lo Manthang", "Kali Gandaki", "Tiji Festival"],
      bestTime: "Mar-Oct",
      difficulty: "Moderate",
      priceRange: "$$$",
      duration: "10-12 days"
    },
    {
      id: 14,
      name: "Tsum Valley",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8BlqMAGB0n_dUzRkkIJFUMX7BTI544Z-z7Q&s",
      description: "Sacred Himalayan valley with ancient Buddhist culture.",
      highlights: ["Milarepa Cave", "Ancient Monasteries", "Sacred Sites"],
      bestTime: "Mar-May, Sep-Nov",
      difficulty: "Challenging",
      priceRange: "$$",
      duration: "14-16 days"
    },
    {
      id: 15,
      name: "Dhulikhel",
      image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/13/cb/36/a7.jpg",
      description: "Traditional Newari town with stunning Himalayan panorama.",
      highlights: ["Namobuddha", "Panoramic Views", "Cultural Heritage"],
      bestTime: "Year-round",
      difficulty: "Easy",
      priceRange: "$",
      duration: "1-2 days"
    },
  ]);

  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedDestination, setSelectedDestination] = useState(null);

  const difficulties = ['All', 'Easy', 'Moderate', 'Challenging'];

  const filteredDestinations = destinations
    .filter(dest => 
      selectedDifficulty === 'All' || dest.difficulty === selectedDifficulty
    )
    .filter(dest =>
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.highlights.some(highlight => 
        highlight.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    .sort((a, b) => {
      switch(sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'difficulty':
          const difficultyOrder = { 'Easy': 1, 'Moderate': 2, 'Challenging': 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        case 'duration':
          return a.duration.localeCompare(b.duration);
        default:
          return 0;
      }
    });

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return '#48bb78';
      case 'Moderate': return '#ed8936';
      case 'Challenging': return '#e53e3e';
      default: return '#718096';
    }
  };

  const getPriceRangeColor = (priceRange) => {
    switch(priceRange) {
      case '$': return '#48bb78';
      case '$$': return '#ed8936';
      case '$$$': return '#e53e3e';
      default: return '#718096';
    }
  };

  const handlePlanVisit = (destination) => {
    alert(`Planning visit to ${destination.name}! This would open a booking form in a real application.`);
  };

  const handleLearnMore = (destination) => {
    setSelectedDestination(destination);
  };

  const closeModal = () => {
    setSelectedDestination(null);
  };

  return (
    <div className="destinations-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="destinations-header"
      >
        <h1>Discover Nepal's Wonders</h1>
        <p>From Himalayan peaks to cultural treasures, explore the best of Nepal</p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="filters-section"
      >
        <div className="search-box">
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Filter by Difficulty:</label>
            <div className="difficulty-buttons">
              {difficulties.map(difficulty => (
                <button
                  key={difficulty}
                  className={`difficulty-btn ${selectedDifficulty === difficulty ? 'active' : ''}`}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  style={{
                    background: selectedDifficulty === difficulty ? getDifficultyColor(difficulty) : 'white'
                  }}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">Name</option>
              <option value="difficulty">Difficulty</option>
              <option value="duration">Duration</option>
            </select>
          </div>
        </div>

        <div className="results-info">
          Showing {filteredDestinations.length} of {destinations.length} destinations
        </div>
      </motion.div>

      {/* Destinations Grid */}
      <motion.div
        className="destinations-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {filteredDestinations.map((destination, index) => (
          <motion.div
            key={destination.id}
            className="destination-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="destination-image">
              <img src={destination.image} alt={destination.name} />
              <div 
                className="difficulty-badge"
                style={{ background: getDifficultyColor(destination.difficulty) }}
              >
                {destination.difficulty}
              </div>
              <div className="price-badge" style={{ background: getPriceRangeColor(destination.priceRange) }}>
                {destination.priceRange}
              </div>
              <div className="best-time">Best: {destination.bestTime}</div>
            </div>
            <div className="destination-info">
              <div className="destination-header">
                <h3>{destination.name}</h3>
                <span className="duration">{destination.duration}</span>
              </div>
              <p className="destination-description">{destination.description}</p>
              
              <div className="highlights">
                <h4>Highlights:</h4>
                <ul>
                  {destination.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
              
              <div className="destination-actions">
                <button 
                  className="plan-btn"
                  onClick={() => handlePlanVisit(destination)}
                >
                  Plan Visit
                </button>
                <button 
                  className="learn-btn"
                  onClick={() => handleLearnMore(destination)}
                >
                  Learn More
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal for Learn More */}
      {selectedDestination && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="modal-overlay"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeModal}>×</button>
            <h2>{selectedDestination.name}</h2>
            <div className="modal-details">
              <div className="detail-item">
                <strong>Best Time to Visit:</strong> {selectedDestination.bestTime}
              </div>
              <div className="detail-item">
                <strong>Difficulty:</strong> 
                <span style={{ color: getDifficultyColor(selectedDestination.difficulty) }}>
                  {selectedDestination.difficulty}
                </span>
              </div>
              <div className="detail-item">
                <strong>Duration:</strong> {selectedDestination.duration}
              </div>
              <div className="detail-item">
                <strong>Price Range:</strong> 
                <span style={{ color: getPriceRangeColor(selectedDestination.priceRange) }}>
                  {selectedDestination.priceRange}
                </span>
              </div>
            </div>
            <p>{selectedDestination.description}</p>
            <div className="highlights">
              <h4>Key Highlights:</h4>
              <ul>
                {selectedDestination.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
            <button 
              className="modal-plan-btn"
              onClick={() => handlePlanVisit(selectedDestination)}
            >
              Start Planning Your Trip
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Travel Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="travel-tips"
      >
        <h2>Travel Tips for Nepal</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <span>🛂</span>
            <h4>Visa Requirements</h4>
            <p>Most nationalities can get visa on arrival. Bring passport photos.</p>
          </div>
          <div className="tip-card">
            <span>🌤️</span>
            <h4>Best Seasons</h4>
            <p>Spring (Mar-May) and Autumn (Sep-Nov) offer the best weather.</p>
          </div>
          <div className="tip-card">
            <span>💰</span>
            <h4>Currency</h4>
            <p>Nepalese Rupee (NPR). Carry cash for remote areas.</p>
          </div>
          <div className="tip-card">
            <span>🏥</span>
            <h4>Health & Safety</h4>
            <p>Drink bottled water and get travel insurance for trekking.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Destinations;