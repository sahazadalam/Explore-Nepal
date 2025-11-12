import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Quick stats data
  const statsData = [
    { number: "8", label: "World's Highest Peaks", icon: "🏔️" },
    { number: "125+", label: "Ethnic Groups", icon: "👨‍👩‍👧‍👦" },
    { number: "1,000+", label: "Heritage Sites", icon: "🏛️" },
    { number: "50+", label: "National Parks", icon: "🌳" }
  ];

  // Featured destinations
  const featuredDestinations = [
    {
      id: 1,
      name: "Kathmandu Valley",
      image: "https://www.wondersofnepal.com/wp-content/uploads/2019/06/1487329951_pashupatinath-temple.jpeg",
      description: "Explore ancient temples and rich cultural heritage in the capital city",
      type: "Cultural",
      duration: "3-5 days",
      bestTime: "Oct-Dec"
    },
    {
      id: 2,
      name: "Pokhara",
      image: "https://hsj.com.np/uploads/0000/386/2020/05/03/pokhara.jpg",
      description: "Gateway to Annapurna with stunning lakes and mountain views",
      type: "Adventure",
      duration: "2-4 days",
      bestTime: "Sep-Nov"
    },
    {
      id: 3,
      name: "Everest Region",
      image: "https://tse3.mm.bing.net/th/id/OIP.yXU-nLit1Ahb7BTX2UIB_gHaDP?pid=Api&P=0&h=180",
      description: "Trek to the base of the world's highest peak",
      type: "Trekking",
      duration: "12-16 days",
      bestTime: "Mar-May"
    },
    {
      id: 4,
      name: "Chitwan National Park",
      image: "https://tse4.mm.bing.net/th/id/OIP.Th7OIh6zybyoAl1bsw_lLQHaEK?pid=Api&P=0&h=180",
      description: "Wildlife safari and jungle adventures in UNESCO site",
      type: "Wildlife",
      duration: "2-3 days",
      bestTime: "Oct-Mar"
    }
  ];

  // Popular activities
  const popularActivities = [
    { icon: "🥾", name: "Trekking", count: "50+ Routes" },
    { icon: "🕌", name: "Cultural Tours", count: "100+ Sites" },
    { icon: "🐘", name: "Wildlife Safari", count: "5 Parks" },
    { icon: "🚁", name: "Adventure Sports", count: "15+ Activities" },
    { icon: "🕉️", name: "Spiritual Journeys", count: "Sacred Sites" },
    { icon: "🏞️", name: "Nature Walks", count: "Beautiful Trails" }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United States",
      text: "ExploreNepal made my Everest Base Camp trek seamless. The guides were knowledgeable and the arrangements perfect!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "David Chen",
      country: "Australia",
      text: "The cultural tour of Kathmandu Valley was incredible. Learned so much about Nepal's rich heritage and traditions.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Maria Rodriguez",
      country: "Spain",
      text: "Pokhara's beauty took my breath away. The paragliding experience was the highlight of my trip!",
      rating: 4,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  // Travel tips
  const travelTips = [
    {
      icon: "🛂",
      title: "Visa Requirements",
      description: "Most nationalities get visa on arrival. Bring passport photos and $30 USD."
    },
    {
      icon: "💵",
      title: "Currency",
      description: "Nepalese Rupee (NPR). Carry cash for remote areas. ATMs available in cities."
    },
    {
      icon: "🌤️",
      title: "Best Time to Visit",
      description: "Spring (Mar-May) and Autumn (Sep-Nov) offer perfect weather for trekking."
    },
    {
      icon: "🏥",
      title: "Health & Safety",
      description: "Drink bottled water, get travel insurance, and pack basic medications."
    }
  ];

  // Contact information
  const contactInfo = {
    phone: "+9779740782053",
    email: "sahazadalam02@gmail.com",
    whatsapp: "+9779740782053"
  };

  // Fetch Nepal news
  useEffect(() => {
    const fetchNews = async () => {
      try {
        // Simulated news data with proper images
        const demoNews = [
          {
            title: "Nepal Tourism Recovery Exceeds Expectations in 2024",
            description: "Tourist arrivals show 45% increase compared to previous year, signaling strong recovery.",
            image: "https://wptravel.io/wp-content/uploads/2024/01/wp-travel-9-768x576.jpg",
            link: "#",
            pubDate: new Date().toISOString(),
            category: "Tourism"
          },
          {
            title: "New Trekking Routes Approved in Annapurna Region",
            description: "Government opens 3 new sustainable trekking routes to reduce congestion.",
            image: "https://tse2.mm.bing.net/th/id/OIP.i_S0_qZdx5hkivzivikMIwHaDH?pid=Api&P=0&h=180",
            link: "#",
            pubDate: new Date().toISOString(),
            category: "Adventure"
          },
          {
            title: "Pokhara International Airport Begins International Flights",
            description: "Direct flights now available from major Asian cities to Pokhara.",
            image: "https://aawaajnews.com/wp-content/uploads/2022/11/309201866_208901944798095_8003476040955712918_n.jpg",
            link: "#",
            pubDate: new Date().toISOString(),
            category: "Infrastructure"
          },
          {
            title: "Cultural Heritage Sites Receive UNESCO Funding",
            description: "Seven historical sites in Kathmandu Valley get restoration grants.",
            image: "https://tse2.mm.bing.net/th/id/OIP.gJVXMOHNyOfvTkpOjuBJMgHaDL?pid=Api&P=0&h=180",
            link: "#",
            pubDate: new Date().toISOString(),
            category: "Culture"
          }
        ];
        setNews(demoNews);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoadingNews(false);
      }
    };

    fetchNews();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Button handlers
  const handleGetStarted = () => {
    navigate('/destinations');
  };

  const handleExploreHotels = () => {
    navigate('/hotels');
  };

  const handleViewWeather = () => {
    navigate('/weather');
  };

  const handleReadGuides = () => {
    navigate('/guides');
  };

  const handleBookNow = (destinationId) => {
    navigate(`/destinations/${destinationId}`);
  };

  const handleContactClick = (type) => {
    switch(type) {
      case 'phone':
        window.location.href = `tel:${contactInfo.phone}`;
        break;
      case 'email':
        window.location.href = `mailto:${contactInfo.email}`;
        break;
      case 'whatsapp':
        window.open(`https://wa.me/${contactInfo.whatsapp.replace('+', '')}`, '_blank');
        break;
      default:
        break;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  // Contact section styles (internal CSS)
  const contactStyles = {
    contactSection: {
      backgroundColor: '#f8f9fa',
      padding: '80px 0',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    contactContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    contactHeader: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    contactHeaderh2: {
      fontSize: '2.5rem',
      marginBottom: '15px',
      fontWeight: '700'
    },
    contactHeaderp: {
      fontSize: '1.2rem',
      opacity: '0.9'
    },
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      marginBottom: '50px'
    },
    contactCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '15px',
      padding: '30px',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      cursor: 'pointer'
    },
    contactCardHover: {
      transform: 'translateY(-10px)',
      background: 'rgba(255, 255, 255, 0.15)'
    },
    contactIcon: {
      fontSize: '3rem',
      marginBottom: '20px'
    },
    contactCardh3: {
      fontSize: '1.5rem',
      marginBottom: '15px',
      fontWeight: '600'
    },
    contactCardp: {
      fontSize: '1.1rem',
      marginBottom: '20px',
      opacity: '0.9'
    },
    contactButton: {
      backgroundColor: 'white',
      color: '#667eea',
      border: 'none',
      padding: '12px 30px',
      borderRadius: '25px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    contactButtonHover: {
      transform: 'scale(1.05)',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
    },
    contactInfo: {
      textAlign: 'center',
      padding: '30px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '15px',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    contactInfoh4: {
      fontSize: '1.3rem',
      marginBottom: '15px',
      fontWeight: '600'
    },
    contactInfop: {
      fontSize: '1.1rem',
      opacity: '0.9',
      lineHeight: '1.6'
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1544735716-2fdf87773c8a?w=1200&h=800&fit=crop" 
            alt="Nepal Landscape" 
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              Discover the Magic of 
              <span className="highlight"> Nepal</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              From the majestic Himalayas to ancient cultural treasures, experience the adventure of a lifetime. 
              Let us guide you through Nepal's most breathtaking destinations with expert planning and local insights.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="hero-buttons"
            >
              <button onClick={handleGetStarted} className="cta-button primary">
                Start Your Journey
              </button>
              <button onClick={handleExploreHotels} className="cta-button secondary">
                Find Hotels
              </button>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-stats"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {statsData.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-icon">{stat.icon}</span>
                <div className="stat-content">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="quick-nav-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Plan Your Perfect Trip
          </motion.h2>
          <div className="quick-nav-grid">
            <motion.div
              className="nav-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/destinations')}
            >
              <div className="nav-icon">🗺️</div>
              <h3>Destinations</h3>
              <p>Explore amazing places across Nepal</p>
            </motion.div>

            <motion.div
              className="nav-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              onClick={handleExploreHotels}
            >
              <div className="nav-icon">🏨</div>
              <h3>Hotels</h3>
              <p>Find the perfect place to stay</p>
            </motion.div>

            <motion.div
              className="nav-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              onClick={handleReadGuides}
            >
              <div className="nav-icon">📖</div>
              <h3>Travel Guides</h3>
              <p>Expert advice for your journey</p>
            </motion.div>

            <motion.div
              className="nav-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              onClick={handleViewWeather}
            >
              <div className="nav-icon">🌤️</div>
              <h3>Weather</h3>
              <p>Check conditions before you go</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="destinations-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Featured Destinations</h2>
            <p>Discover Nepal's most incredible places to visit</p>
          </motion.div>

          <motion.div
            className="destinations-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {featuredDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                className="destination-card"
                variants={itemVariants}
                whileHover={{ scale: 1.03 }}
              >
                <div className="card-image">
                  <img src={destination.image} alt={destination.name} />
                  <div className="card-badge">{destination.type}</div>
                </div>
                <div className="card-content">
                  <h3>{destination.name}</h3>
                  <p>{destination.description}</p>
                  <div className="destination-meta">
                    <span>⏱️ {destination.duration}</span>
                    <span>📅 {destination.bestTime}</span>
                  </div>
                  <button 
                    onClick={() => handleBookNow(destination.id)}
                    className="explore-btn"
                  >
                    Explore More
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-footer"
          >
            <button onClick={() => navigate('/destinations')} className="view-all-btn">
              View All Destinations →
            </button>
          </motion.div>
        </div>
      </section>

      {/* Popular Activities */}
      <section className="activities-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Popular Activities</h2>
            <p>Experience the best of Nepal's adventures</p>
          </motion.div>

          <div className="activities-grid">
            {popularActivities.map((activity, index) => (
              <motion.div
                key={activity.name}
                className="activity-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="activity-icon">{activity.icon}</div>
                <h4>{activity.name}</h4>
                <p>{activity.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="tips-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Essential Travel Tips</h2>
            <p>Important information for your Nepal adventure</p>
          </motion.div>

          <div className="tips-grid">
            {travelTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                className="tip-card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="tip-icon">{tip.icon}</div>
                <h4>{tip.title}</h4>
                <p>{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

   

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>What Travelers Say</h2>
            <p>Real experiences from our adventurers</p>
          </motion.div>

          <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className={`testimonial-card ${index === activeTestimonial ? 'active' : ''}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ 
                  opacity: index === activeTestimonial ? 1 : 0.3,
                  x: 0
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="testimonial-content">
                  <div className="stars">
                    {'⭐'.repeat(testimonial.rating)}
                  </div>
                  <p>"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.image} alt={testimonial.name} />
                    <div>
                      <h4>{testimonial.name}</h4>
                      <span>{testimonial.country}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === activeTestimonial ? 'active' : ''}`}
                onClick={() => setActiveTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Nepal News */}
      <section className="news-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Latest from Nepal</h2>
            <p>Stay updated with travel news and updates</p>
          </motion.div>

          {loadingNews ? (
            <div className="loading-news">
              <div className="spinner"></div>
              <p>Loading latest news...</p>
            </div>
          ) : (
            <div className="news-grid">
              {news.map((item, index) => (
                <motion.article
                  key={index}
                  className="news-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="news-image">
                    <img src={item.image} alt={item.title} />
                    <span className="news-category">{item.category}</span>
                  </div>
                  <div className="news-content">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    <div className="news-meta">
                      <time>{new Date(item.pubDate).toLocaleDateString()}</time>
                      <a href={item.link} className="read-more">Read More →</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
   {/* Contact Section */}
      <section style={contactStyles.contactSection}>
        <div style={contactStyles.contactContainer}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={contactStyles.contactHeader}
          >
            <h2 style={contactStyles.contactHeaderh2}>Get In Touch</h2>
            <p style={contactStyles.contactHeaderp}>We're here to help you plan your perfect Nepal adventure</p>
          </motion.div>

          <div style={contactStyles.contactGrid}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              style={contactStyles.contactCard}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleContactClick('phone')}
            >
              <div style={contactStyles.contactIcon}>📞</div>
              <h3 style={contactStyles.contactCardh3}>Call Us</h3>
              <p style={contactStyles.contactCardp}>{contactInfo.phone}</p>
              <motion.button 
                style={contactStyles.contactButton}
                whileHover={{ scale: 1.05, backgroundColor: '#f8f9fa' }}
              >
                Call Now
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={contactStyles.contactCard}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleContactClick('email')}
            >
              <div style={contactStyles.contactIcon}>✉️</div>
              <h3 style={contactStyles.contactCardh3}>Email Us</h3>
              <p style={contactStyles.contactCardp}>{contactInfo.email}</p>
              <motion.button 
                style={contactStyles.contactButton}
                whileHover={{ scale: 1.05, backgroundColor: '#f8f9fa' }}
              >
                Send Email
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={contactStyles.contactCard}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleContactClick('whatsapp')}
            >
              <div style={contactStyles.contactIcon}>💬</div>
              <h3 style={contactStyles.contactCardh3}>WhatsApp</h3>
              <p style={contactStyles.contactCardp}>{contactInfo.whatsapp}</p>
              <motion.button 
                style={contactStyles.contactButton}
                whileHover={{ scale: 1.05, backgroundColor: '#f8f9fa' }}
              >
                Message Us
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={contactStyles.contactInfo}
          >
            
          </motion.div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>Ready for Your Nepal Adventure?</h2>
            <p>Start planning your dream trip today with our expert guides and local insights</p>
            <div className="cta-buttons">
              <button onClick={handleGetStarted} className="cta-btn primary">
                Start Planning
              </button>
              <button onClick={() => navigate('/contact')} className="cta-btn secondary">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;