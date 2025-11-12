import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Hotels.css';

const Hotels = () => {
  const [hotels] = useState([
    {
      id: 1,
      name: "Yak & Yeti Hotel",
      location: "Kathmandu",
      price: 120,
      rating: 4.5,
      reviews: 1287,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "A legendary 5-star luxury hotel blending heritage with modern comforts in the heart of Kathmandu.",
      amenities: ["Free WiFi", "Swimming Pool", "Luxury Spa", "Fine Dining", "Airport Shuttle", "Business Center", "Fitness Center"],
      type: "Luxury",
      distance: "5 km from city center",
      featured: true,
      sustainable: false
    },
    {
      id: 2,
      name: "Temple Tree Resort & Spa",
      location: "Pokhara",
      price: 80,
      rating: 4.3,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Boutique lakeside resort offering breathtaking mountain views and holistic wellness experiences.",
      amenities: ["Lake View", "Ayurvedic Spa", "Organic Garden", "Restaurant", "Free Parking", "Yoga Classes"],
      type: "Boutique",
      distance: "2 km from Phewa Lake",
      featured: false,
      sustainable: true
    },
    {
      id: 3,
      name: "Hyatt Regency Kathmandu",
      location: "Kathmandu",
      price: 150,
      rating: 4.7,
      reviews: 2156,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600",
      description: "World-class 5-star hotel featuring traditional Nepali architecture and international standards.",
      amenities: ["Infinity Pool", "Spa", "3 Restaurants", "Fitness Center", "Business Center", "Conference Facilities"],
      type: "5 Star",
      distance: "8 km from airport",
      featured: true,
      sustainable: false
    },
    {
      id: 4,
      name: "Fishtail Lodge",
      location: "Pokhara",
      price: 95,
      rating: 4.4,
      reviews: 756,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600",
      description: "Iconic luxury lodge situated on a peninsula with panoramic views of Phewa Lake and Annapurna range.",
      amenities: ["Private Lake Access", "Boating", "Fine Dining", "Landscaped Gardens", "Mountain View"],
      type: "Resort",
      distance: "On Phewa Lake",
      featured: false,
      sustainable: false
    },
    {
      id: 5,
      name: "Dwarika's Hotel",
      location: "Kathmandu",
      price: 180,
      rating: 4.8,
      reviews: 1342,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600",
      description: "Award-winning heritage hotel showcasing exquisite Newari woodcraft and cultural preservation.",
      amenities: ["Heritage Rooms", "Swimming Pool", "Spa", "Cultural Shows", "Fine Dining", "Art Gallery"],
      type: "Heritage",
      distance: "6 km from city center",
      featured: true,
      sustainable: true
    },
    {
      id: 6,
      name: "Hotel Moonlight",
      location: "Pokhara",
      price: 45,
      rating: 4.2,
      reviews: 543,
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600",
      description: "Excellent budget-friendly option with modern amenities and prime lakeside location.",
      amenities: ["Free WiFi", "Restaurant", "Sun Terrace", "24-hour Front Desk", "Tour Desk", "Currency Exchange"],
      type: "Budget",
      distance: "1 km from lakeside",
      featured: false,
      sustainable: false
    },
    {
      id: 7,
      name: "The Everest Hotel",
      location: "Kathmandu",
      price: 110,
      rating: 4.1,
      reviews: 678,
      image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600",
      description: "Premium business hotel with state-of-the-art conference facilities and elegant accommodations.",
      amenities: ["Business Center", "Swimming Pool", "Fitness Center", "Restaurant", "Meeting Rooms", "Executive Lounge"],
      type: "Business",
      distance: "4 km from Thamel",
      featured: false,
      sustainable: false
    },
    {
      id: 8,
      name: "Tiger Palace Resort",
      location: "Bhairahawa",
      price: 130,
      rating: 4.6,
      reviews: 923,
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      description: "Luxury integrated resort offering entertainment, gaming, and premium accommodations near Lumbini.",
      amenities: ["Casino", "Swimming Pool", "Spa", "Multiple Restaurants", "Entertainment", "Shopping Arcade"],
      type: "Resort & Casino",
      distance: "10 km from Lumbini",
      featured: true,
      sustainable: false
    },
    {
      id: 9,
      name: "Barahi Jungle Lodge",
      location: "Chitwan",
      price: 75,
      rating: 4.4,
      reviews: 812,
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600",
      description: "Authentic jungle experience with eco-friendly accommodations and wildlife safari adventures.",
      amenities: ["Jungle Safari", "Cultural Shows", "Swimming Pool", "Restaurant", "Nature Walks", "Bird Watching"],
      type: "Jungle Lodge",
      distance: "Inside buffer zone",
      featured: false,
      sustainable: true
    },
    {
      id: 10,
      name: "Hotel Sherpa",
      location: "Namche Bazaar",
      price: 35,
      rating: 4.0,
      reviews: 445,
      image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=600",
      description: "Cozy mountain lodge perfect for Everest trekkers with warm hospitality and essential amenities.",
      amenities: ["Mountain View", "Hot Shower", "Restaurant", "Heated Rooms", "Tour Planning", "Equipment Rental"],
      type: "Mountain Lodge",
      distance: "Central Namche",
      featured: false,
      sustainable: false
    },
    {
      id: 11,
      name: "The Pavilions Himalayas",
      location: "Pokhara",
      price: 200,
      rating: 4.9,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600",
      description: "Luxury eco-resort featuring private villas, organic farming, and sustainable tourism practices.",
      amenities: ["Private Villas", "Infinity Pool", "Wellness Spa", "Organic Farm", "Yoga Studio", "Private Chefs"],
      type: "Luxury Eco-Resort",
      distance: "15 km from Pokhara",
      featured: true,
      sustainable: true
    },
    {
      id: 12,
      name: "Hotel Traditional Comfort",
      location: "Bhaktapur",
      price: 55,
      rating: 4.3,
      reviews: 389,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Beautifully restored Newari house offering cultural immersion and traditional architecture.",
      amenities: ["Heritage Building", "Courtyard", "Traditional Restaurant", "Cultural Experience", "Free WiFi"],
      type: "Heritage",
      distance: "In Bhaktapur Durbar Square",
      featured: false,
      sustainable: true
    },
    {
      id: 13,
      name: "Soaltee Crowne Plaza",
      location: "Kathmandu",
      price: 125,
      rating: 4.4,
      reviews: 1567,
      image: "https://images.unsplash.com/photo-15841329158018-9fe7c8e150d1?w=600",
      description: "International standard hotel with extensive facilities and premium service in central Kathmandu.",
      amenities: ["Multiple Pools", "10 Restaurants", "Casino", "Tennis Court", "Shopping Mall", "Banquet Hall"],
      type: "5 Star",
      distance: "3 km from city center",
      featured: true,
      sustainable: false
    },
    {
      id: 14,
      name: "Hotel Annapurna",
      location: "Pokhara",
      price: 65,
      rating: 4.2,
      reviews: 634,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600",
      description: "Comfortable mid-range hotel with excellent service and convenient lakeside location.",
      amenities: ["Lake View", "Restaurant", "Bar", "Garden", "Free Parking", "Tour Assistance"],
      type: "Mid-range",
      distance: "500m from lakeside",
      featured: false,
      sustainable: false
    },
    {
      id: 15,
      name: "Shambala Resort",
      location: "Nagarkot",
      price: 90,
      rating: 4.5,
      reviews: 478,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
      description: "Mountain resort offering spectacular Himalayan sunrise views and peaceful surroundings.",
      amenities: ["Mountain View", "Spa", "Restaurant", "Hiking Trails", "Yoga Deck", "Fireplace Lounge"],
      type: "Mountain Resort",
      distance: "32 km from Kathmandu",
      featured: false,
      sustainable: true
    },
    {
      id: 16,
      name: "Hotel View Bhaktapur",
      location: "Bhaktapur",
      price: 40,
      rating: 4.1,
      reviews: 289,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Budget-friendly hotel with rooftop views of Bhaktapur's ancient cityscape.",
      amenities: ["Rooftop Terrace", "Free WiFi", "Restaurant", "Tour Desk", "Currency Exchange"],
      type: "Budget",
      distance: "Near Durbar Square",
      featured: false,
      sustainable: false
    },
    {
      id: 17,
      name: "Mountain Resort",
      location: "Dhulikhel",
      price: 85,
      rating: 4.3,
      reviews: 412,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
      description: "Serene hill station resort with panoramic Himalayan views and wellness focus.",
      amenities: ["Mountain View", "Spa", "Restaurant", "Meditation Garden", "Hiking", "Cultural Tours"],
      type: "Mountain Resort",
      distance: "30 km from Kathmandu",
      featured: false,
      sustainable: true
    },
    {
      id: 18,
      name: "Hotel Green Mansions",
      location: "Chitwan",
      price: 60,
      rating: 4.2,
      reviews: 356,
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600",
      description: "Eco-friendly jungle resort offering authentic Tharu cultural experiences and wildlife tours.",
      amenities: ["Jungle Safari", "Cultural Shows", "Pool", "Restaurant", "Nature Walks", "Bicycle Rental"],
      type: "Jungle Lodge",
      distance: "Near National Park",
      featured: false,
      sustainable: true
    },
    {
      id: 19,
      name: "Radisson Hotel Kathmandu",
      location: "Kathmandu",
      price: 140,
      rating: 4.6,
      reviews: 1892,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600",
      description: "Contemporary luxury hotel with international standards and prime business location.",
      amenities: ["Pool", "Spa", "Fitness Center", "Business Center", "Restaurants", "Bar"],
      type: "5 Star",
      distance: "2 km from airport",
      featured: true,
      sustainable: false
    },
    {
      id: 20,
      name: "Hotel Peace Palace",
      location: "Lumbini",
      price: 50,
      rating: 4.0,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Simple and peaceful accommodation for pilgrims and visitors to Buddha's birthplace.",
      amenities: ["Garden", "Restaurant", "Meditation Space", "Tour Desk", "Free WiFi"],
      type: "Budget",
      distance: "5 km from Maya Devi Temple",
      featured: false,
      sustainable: false
    },
    {
      id: 21,
      name: "Fulbari Resort & Spa",
      location: "Pokhara",
      price: 110,
      rating: 4.4,
      reviews: 723,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600",
      description: "Hilltop resort offering stunning valley views and comprehensive wellness facilities.",
      amenities: ["Valley View", "Spa", "Pool", "Restaurant", "Golf Course", "Adventure Sports"],
      type: "Resort",
      distance: "8 km from Pokhara",
      featured: false,
      sustainable: false
    },
    {
      id: 22,
      name: "Hotel Tibet International",
      location: "Kathmandu",
      price: 95,
      rating: 4.2,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Cultural hotel showcasing Tibetan architecture and hospitality in the heart of Kathmandu.",
      amenities: ["Tibetan Decor", "Restaurant", "Garden", "Cultural Shows", "Tour Desk", "Souvenir Shop"],
      type: "Boutique",
      distance: "1 km from Boudhanath",
      featured: false,
      sustainable: true
    },
    {
      id: 23,
      name: "Tara Gaon Resort",
      location: "Pokhara",
      price: 70,
      rating: 4.1,
      reviews: 445,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600",
      description: "Charming resort with traditional architecture and beautiful garden settings.",
      amenities: ["Garden", "Restaurant", "Bar", "Cultural Programs", "Tour Assistance", "Free Parking"],
      type: "Resort",
      distance: "3 km from lakeside",
      featured: false,
      sustainable: false
    },
    {
      id: 24,
      name: "Hotel Manaslu",
      location: "Kathmandu",
      price: 85,
      rating: 4.0,
      reviews: 512,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Comfortable business hotel with modern amenities and convenient Thamel location.",
      amenities: ["Business Center", "Restaurant", "Bar", "Conference Room", "Travel Desk", "Free WiFi"],
      type: "Business",
      distance: "In Thamel area",
      featured: false,
      sustainable: false
    },
    {
      id: 25,
      name: "Mountain View Resort",
      location: "Syangja",
      price: 55,
      rating: 4.3,
      reviews: 278,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
      description: "Eco-resort offering authentic village experience and stunning mountain panoramas.",
      amenities: ["Mountain View", "Organic Farm", "Village Tours", "Restaurant", "Trekking", "Cultural Immersion"],
      type: "Eco Resort",
      distance: "45 km from Pokhara",
      featured: false,
      sustainable: true
    },
    {
      id: 26,
      name: "Hotel Silver Oak",
      location: "Pokhara",
      price: 75,
      rating: 4.2,
      reviews: 389,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600",
      description: "Modern hotel with contemporary design and excellent service standards.",
      amenities: ["Lake View", "Restaurant", "Bar", "Garden", "Conference Room", "Spa Services"],
      type: "Mid-range",
      distance: "1.5 km from lakeside",
      featured: false,
      sustainable: false
    },
    {
      id: 27,
      name: "Heritage Garden Hotel",
      location: "Patán",
      price: 65,
      rating: 4.4,
      reviews: 423,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Restored traditional building with beautiful courtyard and cultural ambiance.",
      amenities: ["Heritage Building", "Courtyard", "Restaurant", "Cultural Tours", "Art Exhibitions", "Free WiFi"],
      type: "Heritage",
      distance: "Near Patán Durbar Square",
      featured: false,
      sustainable: true
    },
    {
      id: 28,
      name: "Hotel Snowland",
      location: "Kathmandu",
      price: 45,
      rating: 3.9,
      reviews: 267,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Budget accommodation with clean rooms and friendly service in central location.",
      amenities: ["Free WiFi", "Restaurant", "Roof Terrace", "24-hour Desk", "Laundry Service", "Travel Desk"],
      type: "Budget",
      distance: "In Thamel area",
      featured: false,
      sustainable: false
    },
    {
      id: 29,
      name: "Rara Safari Resort",
      location: "Mugu",
      price: 30,
      rating: 3.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
      description: "Basic accommodation for adventurers visiting remote Rara Lake in far-western Nepal.",
      amenities: ["Lake View", "Restaurant", "Hot Water", "Guided Tours", "Camping Facilities"],
      type: "Adventure Lodge",
      distance: "Near Rara Lake",
      featured: false,
      sustainable: false
    },
    {
      id: 30,
      name: "Hotel Blue Star",
      location: "Pokhara",
      price: 50,
      rating: 4.0,
      reviews: 334,
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600",
      description: "Reliable budget hotel with good facilities and convenient access to major attractions.",
      amenities: ["Free WiFi", "Restaurant", "Garden", "Tour Desk", "Currency Exchange", "Laundry"],
      type: "Budget",
      distance: "2 km from lakeside",
      featured: false,
      sustainable: false
    }
  ]);

  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [sortBy, setSortBy] = useState('rating');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSustainable, setShowSustainable] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const hotelsPerPage = 9;

  const locations = ['All', 'Kathmandu', 'Pokhara', 'Chitwan', 'Bhairahawa', 'Namche Bazaar', 'Bhaktapur', 'Nagarkot', 'Dhulikhel', 'Lumbini', 'Patán', 'Syangja', 'Mugu'];
  const types = ['All', 'Luxury', 'Boutique', '5 Star', 'Resort', 'Budget', 'Business', 'Heritage', 'Jungle Lodge', 'Mountain Lodge', 'Resort & Casino', 'Luxury Eco-Resort', 'Mid-range', 'Mountain Resort', 'Eco Resort', 'Adventure Lodge'];

  const filteredHotels = hotels
    .filter(hotel => selectedLocation === 'All' || hotel.location === selectedLocation)
    .filter(hotel => selectedType === 'All' || hotel.type === selectedType)
    .filter(hotel => {
      const price = hotel.price;
      return price >= priceRange[0] && price <= priceRange[1];
    })
    .filter(hotel => 
      hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hotel.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(hotel => !showSustainable || hotel.sustainable)
    .sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'reviews') {
        return b.reviews - a.reviews;
      }
      return b.rating - a.rating;
    });

  // Pagination
  const indexOfLastHotel = currentPage * hotelsPerPage;
  const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
  const currentHotels = filteredHotels.slice(indexOfFirstHotel, indexOfLastHotel);
  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return '#27ae60';
    if (rating >= 4.0) return '#f39c12';
    if (rating >= 3.5) return '#e67e22';
    return '#e74c3c';
  };

  const getRatingText = (rating) => {
    if (rating >= 4.5) return 'Excellent';
    if (rating >= 4.0) return 'Very Good';
    if (rating >= 3.5) return 'Good';
    return 'Average';
  };

  const resetFilters = () => {
    setSelectedLocation('All');
    setSelectedType('All');
    setPriceRange([0, 200]);
    setSearchTerm('');
    setShowSustainable(false);
    setCurrentPage(1);
  };

  return (
    <div className="hotels-container">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="hotels-header"
      >
        <h1>Discover Nepal's Finest Accommodations</h1>
        <p>From luxury heritage hotels to eco-friendly mountain lodges - find your perfect stay in the Himalayas</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="search-section"
      >
        <div className="search-container">
          <input
            type="text"
            placeholder="Search hotels by name, location, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">🔍 Search</button>
        </div>
      </motion.div>

      {/* Filters Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="filters-section"
      >
        <div className="filters-grid">
          {/* Location Filter */}
          <div className="filter-group">
            <label>📍 Location</label>
            <select 
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="filter-select"
            >
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div className="filter-group">
            <label>🏨 Hotel Type</label>
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="filter-select"
            >
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Sort Filter */}
          <div className="filter-group">
            <label>📊 Sort By</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="rating">Highest Rated</option>
              <option value="price">Price (Low to High)</option>
              <option value="name">Name (A-Z)</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>

          {/* Sustainable Filter */}
          <div className="filter-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showSustainable}
                onChange={(e) => setShowSustainable(e.target.checked)}
                className="filter-checkbox"
              />
              🌱 Eco-Friendly Only
            </label>
          </div>
        </div>

        {/* Price Range */}
        <div className="price-filter-section">
          <label>💰 Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
          <div className="price-slider-container">
            <input
              type="range"
              min="0"
              max="200"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
              className="slider"
            />
            <input
              type="range"
              min="0"
              max="200"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="slider"
            />
          </div>
        </div>

        {/* Active Filters */}
        <div className="active-filters">
          {selectedLocation !== 'All' && (
            <span className="active-filter">
              📍 {selectedLocation}
              <button onClick={() => setSelectedLocation('All')}>×</button>
            </span>
          )}
          {selectedType !== 'All' && (
            <span className="active-filter">
              🏨 {selectedType}
              <button onClick={() => setSelectedType('All')}>×</button>
            </span>
          )}
          {showSustainable && (
            <span className="active-filter">
              🌱 Eco-Friendly
              <button onClick={() => setShowSustainable(false)}>×</button>
            </span>
          )}
          <span className="results-count">
            {filteredHotels.length} {filteredHotels.length === 1 ? 'hotel' : 'hotels'} found
          </span>
          {(selectedLocation !== 'All' || selectedType !== 'All' || showSustainable || priceRange[0] > 0 || priceRange[1] < 200) && (
            <button onClick={resetFilters} className="reset-filters-btn">
              🔄 Reset Filters
            </button>
          )}
        </div>
      </motion.div>

      {/* Hotels Grid */}
      <motion.div
        className="hotels-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <AnimatePresence>
          {currentHotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              className={`hotel-card ${hotel.featured ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              layout
            >
              {hotel.featured && <div className="featured-badge">⭐ Featured</div>}
              {hotel.sustainable && <div className="sustainable-badge">🌱 Eco-Friendly</div>}
              
              <div className="hotel-image">
                <img src={hotel.image} alt={hotel.name} />
                <div className="hotel-price">${hotel.price}<span>/night</span></div>
                <div 
                  className="hotel-rating"
                  style={{ backgroundColor: getRatingColor(hotel.rating) }}
                >
                  ⭐ {hotel.rating} <span className="rating-text">({getRatingText(hotel.rating)})</span>
                </div>
                <div className="hotel-type">{hotel.type}</div>
              </div>
              
              <div className="hotel-info">
                <h3>{hotel.name}</h3>
                <p className="hotel-location">
                  📍 {hotel.location} • {hotel.distance}
                </p>
                <p className="hotel-description">{hotel.description}</p>
                
                <div className="reviews-section">
                  <span className="reviews-count">📝 {hotel.reviews} reviews</span>
                </div>

                <div className="hotel-amenities">
                  <strong>🏆 Amenities:</strong>
                  <div className="amenities-list">
                    {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                      <span key={idx} className="amenity-tag">{amenity}</span>
                    ))}
                    {hotel.amenities.length > 4 && (
                      <span className="amenity-tag more">+{hotel.amenities.length - 4} more</span>
                    )}
                  </div>
                </div>

                <div className="hotel-actions">
                  <button className="book-btn">📅 Book Now</button>
                  <button className="details-btn" onClick={() => setSelectedHotel(hotel)}>
                    ℹ️ Details
                  </button>
                  <button className="wishlist-btn">❤️ Save</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pagination"
        >
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            ← Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(page => 
              page === 1 || 
              page === totalPages || 
              (page >= currentPage - 1 && page <= currentPage + 1)
            )
            .map((page, index, array) => (
              <React.Fragment key={page}>
                {index > 0 && page - array[index - 1] > 1 && (
                  <span className="pagination-ellipsis">...</span>
                )}
                <button
                  onClick={() => setCurrentPage(page)}
                  className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                >
                  {page}
                </button>
              </React.Fragment>
            ))
          }

          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Next →
          </button>
        </motion.div>
      )}

      {/* No Results Message */}
      {filteredHotels.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="no-results"
        >
          <div className="no-results-icon">🏨</div>
          <h3>No hotels found matching your criteria</h3>
          <p>Try adjusting your filters or search terms to see more options</p>
          <button onClick={resetFilters} className="reset-filters-btn large">
            🔄 Reset All Filters
          </button>
        </motion.div>
      )}

      {/* Hotel Detail Modal */}
      <AnimatePresence>
        {selectedHotel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedHotel(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedHotel(null)}>×</button>
              
              <div className="modal-header">
                <img src={selectedHotel.image} alt={selectedHotel.name} />
                <div className="modal-header-info">
                  <h2>{selectedHotel.name}</h2>
                  <p className="modal-location">📍 {selectedHotel.location} • {selectedHotel.distance}</p>
                  <div className="modal-rating">
                    <span 
                      className="rating-badge"
                      style={{ backgroundColor: getRatingColor(selectedHotel.rating) }}
                    >
                      ⭐ {selectedHotel.rating} ({getRatingText(selectedHotel.rating)})
                    </span>
                    <span className="reviews">📝 {selectedHotel.reviews} reviews</span>
                  </div>
                  <div className="modal-price">${selectedHotel.price}<span>/night</span></div>
                </div>
              </div>

              <div className="modal-body">
                <div className="modal-section">
                  <h3>Description</h3>
                  <p>{selectedHotel.description}</p>
                </div>

                <div className="modal-section">
                  <h3>Amenities</h3>
                  <div className="modal-amenities">
                    {selectedHotel.amenities.map((amenity, idx) => (
                      <span key={idx} className="modal-amenity">{amenity}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3>Hotel Features</h3>
                  <div className="modal-features">
                    <span className="feature-tag">{selectedHotel.type}</span>
                    {selectedHotel.featured && <span className="feature-tag featured">Featured</span>}
                    {selectedHotel.sustainable && <span className="feature-tag sustainable">Eco-Friendly</span>}
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button className="book-btn large">📅 Book Now - ${selectedHotel.price}/night</button>
                <button className="wishlist-btn">❤️ Save to Wishlist</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="booking-tips"
      >
        <h2>🌟 Hotel Booking Tips for Nepal</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">📅</span>
            <h4>Best Time to Book</h4>
            <p>Peak seasons (Oct-Nov, Mar-Apr) require 2-3 months advance booking. Shoulder seasons offer better deals.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">💳</span>
            <h4>Payment Methods</h4>
            <p>Credit cards widely accepted in cities. Carry cash for remote areas and smaller establishments.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🕒</span>
            <h4>Check-in Flexibility</h4>
            <p>Standard check-in: 2 PM, check-out: 12 PM. Early/late requests subject to availability.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🌡️</span>
            <h4>Seasonal Considerations</h4>
            <p>Monsoon (Jun-Sep) offers lush landscapes but limited mountain views. Winter (Dec-Feb) can be chilly.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🎒</span>
            <h4>What to Pack</h4>
            <p>Layered clothing, comfortable shoes, power adapter, and altitude medication for mountain areas.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🌍</span>
            <h4>Sustainable Travel</h4>
            <p>Choose eco-friendly hotels, respect local culture, and support community-based tourism.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hotels;