import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Guides.css';

const Guides = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Trekking', 'Culture', 'Budget', 'Wildlife', 'Spiritual', 'Adventure', 'Food', 'Seasonal', 'Family'];

  const travelGuides = [
    {
      id: 1,
      title: "Trekking in Nepal: Complete Beginner's Guide",
      author: "Sherpa Adventure",
      duration: "15 min read",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500",
      category: "Trekking",
      level: "Beginner",
      description: "Everything you need to know to start your Himalayan adventure. From choosing the right trek to altitude sickness prevention.",
      details: {
        bestSeason: "Spring (Mar-May) & Autumn (Sep-Nov)",
        difficulty: "Easy to Moderate",
        highlights: ["Everest Base Camp", "Annapurna Circuit", "Langtang Valley"],
        essentials: ["Good hiking boots", "Warm clothing", "First aid kit", "Water purification"]
      }
    },
    {
      id: 2,
      title: "Cultural Heritage of Kathmandu Valley",
      author: "Cultural Expert Raj",
      duration: "12 min read",
      image: "https://images.unsplash.com/photo-1544735716-2fdf87773c8a?w=500",
      category: "Culture",
      level: "All Levels",
      description: "Explore the ancient temples, palaces, and traditions that make Kathmandu Valley a UNESCO World Heritage site.",
      details: {
        bestSeason: "Year-round",
        difficulty: "Easy",
        highlights: ["Patan Durbar Square", "Swayambhunath", "Boudhanath Stupa"],
        essentials: ["Modest clothing", "Camera", "Comfortable shoes"]
      }
    },
    {
      id: 3,
      title: "Budget Travel: Nepal on $25 a Day",
      author: "Backpacker Diary",
      duration: "10 min read",
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=500",
      category: "Budget",
      level: "Budget",
      description: "Proven strategies to experience Nepal's beauty without breaking the bank. Accommodation, food, and transport tips.",
      details: {
        bestSeason: "Off-season (Jun-Aug, Dec-Feb)",
        difficulty: "Easy",
        highlights: ["Local buses", "Guesthouse stays", "Street food"],
        essentials: ["Budget tracking app", "Reusable water bottle", "Local SIM card"]
      }
    },
    {
      id: 4,
      title: "Wildlife Safari in Chitwan National Park",
      author: "Nature Guide Sunil",
      duration: "8 min read",
      image: "https://images.unsplash.com/photo-1598973661375-1dfb34b57d0e?w=500",
      category: "Wildlife",
      level: "Family",
      description: "Spot rhinos, tigers, and exotic birds in one of Asia's best wildlife reserves. Complete safari experience guide.",
      details: {
        bestSeason: "Oct-Mar",
        difficulty: "Easy",
        highlights: ["Elephant safari", "Bird watching", "Tharu cultural show"],
        essentials: ["Binoculars", "Neutral-colored clothing", "Insect repellent"]
      }
    },
    {
      id: 5,
      title: "Spiritual Journey to Lumbini",
      author: "Peace Seeker Anjali",
      duration: "6 min read",
      image: "https://images.unsplash.com/photo-1571232350456-8ab7bc84959f?w=500",
      category: "Spiritual",
      level: "All Levels",
      description: "Follow in Buddha's footsteps at his birthplace. Meditation centers, monasteries, and spiritual practices.",
      details: {
        bestSeason: "Oct-Apr",
        difficulty: "Easy",
        highlights: ["Maya Devi Temple", "World Peace Pagoda", "Monastery tour"],
        essentials: ["Meditation cushion", "Journal", "Comfortable walking shoes"]
      }
    },
    {
      id: 6,
      title: "Adventure Sports in Pokhara",
      author: "Adventure Pro Mike",
      duration: "14 min read",
      image: "https://images.unsplash.com/photo-1624797490066-174c4ce69d0c?w=500",
      category: "Adventure",
      level: "Thrill Seeker",
      description: "Paragliding, zip-lining, bungee jumping and more in Nepal's adventure capital. Safety tips and best operators.",
      details: {
        bestSeason: "Sep-Nov, Mar-May",
        difficulty: "Moderate to Hard",
        highlights: ["Paragliding over Phewa Lake", "Bungee jumping", "White water rafting"],
        essentials: ["Adventure insurance", "GoPro camera", "Comfortable activewear"]
      }
    },
    {
      id: 7,
      title: "Nepali Cuisine: Food Lover's Guide",
      author: "Food Explorer Priya",
      duration: "9 min read",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500",
      category: "Food",
      level: "All Levels",
      description: "From momos to dal bhat, explore Nepal's diverse culinary landscape. Street food safety and must-try dishes.",
      details: {
        bestSeason: "Year-round",
        difficulty: "Easy",
        highlights: ["Momos", "Dal Bhat", "Newari cuisine", "Street food tours"],
        essentials: ["Hand sanitizer", "Open mind", "Local food vocabulary"]
      }
    },
    {
      id: 8,
      title: "Monsoon Trekking: Lower Mustang",
      author: "Seasonal Trekker",
      duration: "11 min read",
      image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=500",
      category: "Seasonal",
      level: "Intermediate",
      description: "Discover the rain-shadow areas perfect for trekking during monsoon season. Lower Mustang and Dolpo regions.",
      details: {
        bestSeason: "Jun-Aug",
        difficulty: "Moderate",
        highlights: ["Kagbeni", "Muktinath", "Ancient caves"],
        essentials: ["Waterproof gear", "Quick-dry clothes", "Rain cover for backpack"]
      }
    },
    {
      id: 9,
      title: "Family-Friendly Nepal Itinerary",
      author: "Family Travel Expert",
      duration: "13 min read",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500",
      category: "Family",
      level: "Family",
      description: "Perfect 10-day itinerary for families with children. Safe, engaging activities for all ages.",
      details: {
        bestSeason: "Oct-Apr",
        difficulty: "Easy",
        highlights: ["Pokhara boating", "Chitwan safari", "Cultural shows"],
        essentials: ["Child medications", "Entertainment for travel", "Snacks"]
      }
    },
    {
      id: 10,
      title: "Advanced Trekking: Upper Dolpo",
      author: "Expert Mountaineer",
      duration: "18 min read",
      image: "https://images.unsplash.com/photo-1464822759843-44a1611e4b4a?w=500",
      category: "Trekking",
      level: "Expert",
      description: "Remote and challenging trek through one of Nepal's most isolated regions. Permits, guides, and preparation.",
      details: {
        bestSeason: "May-Oct",
        difficulty: "Hard",
        highlights: ["Shey Phoksundo Lake", "Ancient monasteries", "Nomadic culture"],
        essentials: ["Trekking permit", "Satellite phone", "Winter gear"]
      }
    },
    {
      id: 11,
      title: "Festivals of Nepal: Calendar Guide",
      author: "Cultural Historian",
      duration: "16 min read",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
      category: "Culture",
      level: "All Levels",
      description: "Plan your visit around Nepal's vibrant festivals. Dashain, Tihar, Holi and other cultural celebrations.",
      details: {
        bestSeason: "Year-round (specific festival dates)",
        difficulty: "Easy",
        highlights: ["Dashain", "Tihar", "Holi", "Indra Jatra"],
        essentials: ["Festival-appropriate clothing", "Camera", "Respect for traditions"]
      }
    },
    {
      id: 12,
      title: "Photography Guide: Capturing Nepal",
      author: "Professional Photographer",
      duration: "14 min read",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500",
      category: "Culture",
      level: "All Levels",
      description: "Best spots and techniques for photographing landscapes, people, and wildlife in Nepal.",
      details: {
        bestSeason: "Golden hours year-round",
        difficulty: "Easy",
        highlights: ["Sunrise at Sarangkot", "Street photography in Kathmandu", "Mountain vistas"],
        essentials: ["DSLR/ Mirrorless camera", "Tripod", "Extra batteries", "Lens cleaning kit"]
      }
    },
    {
      id: 13,
      title: "Yoga Retreats in Nepal",
      author: "Yoga Instructor",
      duration: "7 min read",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
      category: "Spiritual",
      level: "All Levels",
      description: "Find your inner peace at Nepal's best yoga and meditation retreats in serene natural settings.",
      details: {
        bestSeason: "Sep-Nov, Mar-May",
        difficulty: "Easy",
        highlights: ["Pokhara lakeside yoga", "Kathmandu meditation centers", "Mountain view ashrams"],
        essentials: ["Yoga mat", "Comfortable clothing", "Open mind"]
      }
    },
    {
      id: 14,
      title: "Luxury Travel: Premium Nepal Experience",
      author: "Luxury Travel Curator",
      duration: "12 min read",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500",
      category: "Adventure",
      level: "Luxury",
      description: "Five-star experiences combining adventure with luxury. Helicopter tours, boutique hotels, and private guides.",
      details: {
        bestSeason: "Year-round",
        difficulty: "Easy",
        highlights: ["Helicopter to Everest", "Luxury lodges", "Private cultural tours"],
        essentials: ["Premium accommodation bookings", "Private transport", "Personal guide"]
      }
    },
    {
      id: 15,
      title: "Bird Watching in Koshi Tappu",
      author: "Ornithology Expert",
      duration: "10 min read",
      image: "https://images.unsplash.com/photo-1419064642531-e575728abf66?w=500",
      category: "Wildlife",
      level: "Specialized",
      description: "Spot over 500 bird species in Nepal's premier bird watching destination. Migration patterns and best viewing spots.",
      details: {
        bestSeason: "Oct-Mar",
        difficulty: "Easy",
        highlights: ["Rare species spotting", "Wetland exploration", "Bird photography"],
        essentials: ["Binoculars", "Bird guide book", "Telephoto lens", "Notebook"]
      }
    },
    {
      id: 16,
      title: "Motorcycle Tour: Nepal's Highways",
      author: "Adventure Rider",
      duration: "17 min read",
      image: "https://images.unsplash.com/photo-1558618666-fcd25856cd63?w=500",
      category: "Adventure",
      level: "Expert",
      description: "Epic motorcycle routes through mountains, valleys, and remote villages. Bike rental and route planning.",
      details: {
        bestSeason: "Mar-May, Sep-Nov",
        difficulty: "Hard",
        highlights: ["Kathmandu to Pokhara", "Off-road adventures", "Mountain passes"],
        essentials: ["International driving permit", "Protective gear", "Tool kit", "GPS device"]
      }
    },
    {
      id: 17,
      title: "Volunteer Tourism: Meaningful Travel",
      author: "Social Impact Coordinator",
      duration: "15 min read",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500",
      category: "Culture",
      level: "All Levels",
      description: "Combine travel with purpose. Ethical volunteering opportunities in education, healthcare, and conservation.",
      details: {
        bestSeason: "Year-round",
        difficulty: "Easy to Moderate",
        highlights: ["Teaching English", "Community development", "Wildlife conservation"],
        essentials: ["Open heart", "Patience", "Cultural sensitivity", "Relevant skills"]
      }
    },
    {
      id: 18,
      title: "Winter Trekking: Annapurna Base Camp",
      author: "Winter Trek Specialist",
      duration: "14 min read",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500",
      category: "Seasonal",
      level: "Intermediate",
      description: "Experience the Himalayas in winter solitude. Special considerations and routes for cold-weather trekking.",
      details: {
        bestSeason: "Dec-Feb",
        difficulty: "Moderate to Hard",
        highlights: ["Snow-covered trails", "Fewer crowds", "Crystal clear mountain views"],
        essentials: ["Four-season sleeping bag", "Thermal layers", "Microspikes", "Winter tent"]
      }
    },
    {
      id: 19,
      title: "Architecture Tour: Newari Heritage",
      author: "Architectural Historian",
      duration: "11 min read",
      image: "https://images.unsplash.com/photo-1548013142-9550e2e8d5b7?w=500",
      category: "Culture",
      level: "All Levels",
      description: "Explore the unique Newari architecture of Kathmandu Valley. Pagodas, courtyards, and wood carvings.",
      details: {
        bestSeason: "Year-round",
        difficulty: "Easy",
        highlights: ["Bhaktapur Durbar Square", "Patan Museum", "Traditional Newari houses"],
        essentials: ["Architecture guidebook", "Sketchbook", "Comfortable walking shoes"]
      }
    },
    {
      id: 20,
      title: "River Adventures: White Water Rafting",
      author: "River Guide Expert",
      duration: "8 min read",
      image: "https://images.unsplash.com/photo-1600271785175-9b21f07d8034?w=500",
      category: "Adventure",
      level: "Intermediate",
      description: "Conquer Nepal's raging rivers. Best rafting routes from gentle floats to extreme rapids.",
      details: {
        bestSeason: "Sep-Nov, Mar-May",
        difficulty: "Moderate",
        highlights: ["Trishuli River", "Kali Gandaki", "Bhote Koshi"],
        essentials: ["Waterproof bag", "River shoes", "Swimwear", "Sun protection"]
      }
    }
  ];

  const filteredGuides = travelGuides.filter(guide => {
    const matchesCategory = selectedCategory === 'All' || guide.category === selectedCategory;
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="guides-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="guides-header"
      >
        <h1>Nepal Travel Guides</h1>
        <p>Expert advice and insider tips for your perfect Nepal adventure</p>
      </motion.div>

      {/* Search and Filter Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="filter-section"
      >
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search guides..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Featured Guide */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="featured-guide"
      >
        <div className="featured-content">
          <div className="featured-text">
            <span className="featured-badge">Featured Guide</span>
            <h2>Essential Nepal Travel Tips 2024</h2>
            <p>Everything you need to know before visiting Nepal - from visa requirements to cultural etiquette and must-pack items for your Himalayan adventure.</p>
            <div className="guide-meta">
              <span>📖 20 min read</span>
              <span>👤 Travel Expert</span>
              <span>🔄 Updated Jan 2024</span>
            </div>
            <div className="featured-highlights">
              <span>✅ Visa & Permit Information</span>
              <span>✅ Cultural Do's and Don'ts</span>
              <span>✅ Emergency Contacts</span>
              <span>✅ Packing Checklist</span>
            </div>
            <button className="read-featured-btn">Read Full Guide</button>
          </div>
          <div className="featured-image">
            <img src="https://images.unsplash.com/photo-1544735716-2fdf87773c8a?w=600" alt="Featured Guide" />
          </div>
        </div>
      </motion.div>

      {/* Guides Grid */}
      <motion.div
        className="guides-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="section-header">
          <h2 className="section-title">
            {selectedCategory === 'All' ? 'All Travel Guides' : `${selectedCategory} Guides`}
            <span className="guide-count">({filteredGuides.length} guides)</span>
          </h2>
          <div className="sort-options">
            <select>
              <option>Sort by: Most Popular</option>
              <option>Sort by: Newest</option>
              <option>Sort by: Reading Time</option>
            </select>
          </div>
        </div>

        <div className="guides-list">
          {filteredGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              className="guide-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="guide-image">
                <img src={guide.image} alt={guide.title} />
                <div className="guide-category">{guide.category}</div>
                <div className="guide-level">{guide.level}</div>
              </div>
              <div className="guide-content">
                <h3>{guide.title}</h3>
                <div className="guide-meta">
                  <span>👤 {guide.author}</span>
                  <span>⏱️ {guide.duration}</span>
                  <span>🎯 {guide.level}</span>
                </div>
                <p className="guide-description">{guide.description}</p>
                
                <div className="guide-details">
                  <div className="detail-item">
                    <strong>Best Season:</strong> {guide.details.bestSeason}
                  </div>
                  <div className="detail-item">
                    <strong>Difficulty:</strong> {guide.details.difficulty}
                  </div>
                  <div className="highlights">
                    <strong>Highlights:</strong> {guide.details.highlights.slice(0, 2).join(', ')}
                  </div>
                </div>

                <div className="card-actions">
                  <button className="read-guide-btn">Read Guide</button>
                  <button className="save-guide-btn">💾 Save</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Interactive Map Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="interactive-section"
      >
        <div className="interactive-content">
          <h2>Explore Nepal Regions</h2>
          <p>Click on different regions to discover specific travel guides and local insights</p>
          <div className="map-placeholder">
            <div className="region-card">
              <h3>🗺️ Interactive Nepal Map</h3>
              <p>Explore guides by region:</p>
              <div className="region-buttons">
                <button>Kathmandu Valley</button>
                <button>Pokhara & Annapurna</button>
                <button>Everest Region</button>
                <button>Chitwan & Terai</button>
                <button>Western Nepal</button>
                <button>Far Western</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default Guides;