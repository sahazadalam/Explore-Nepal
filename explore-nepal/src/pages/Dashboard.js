import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [destinations, setDestinations] = useState([]);
  const [newDestination, setNewDestination] = useState({
    name: '',
    description: '',
    image: '',
    location: '',
    type: 'cultural',
    difficulty: 'easy'
  });
  const [activeTab, setActiveTab] = useState('destinations');

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'destinations'));
      const destinationsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDestinations(destinationsData);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    }
  };

  const addDestination = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'destinations'), {
        ...newDestination,
        createdAt: new Date(),
        addedBy: currentUser?.email || 'admin'
      });
      setNewDestination({ 
        name: '', 
        description: '', 
        image: '', 
        location: '',
        type: 'cultural',
        difficulty: 'easy'
      });
      fetchDestinations();
    } catch (error) {
      console.error('Error adding destination:', error);
    }
  };

  const deleteDestination = async (id) => {
    try {
      await deleteDoc(doc(db, 'destinations', id));
      fetchDestinations();
    } catch (error) {
      console.error('Error deleting destination:', error);
    }
  };

  const stats = {
    totalDestinations: destinations.length,
    culturalSpots: destinations.filter(d => d.type === 'cultural').length,
    adventureSpots: destinations.filter(d => d.type === 'adventure').length,
    easyDestinations: destinations.filter(d => d.difficulty === 'easy').length
  };

  return (
    <div className="dashboard-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-header"
      >
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {currentUser?.displayName || currentUser?.email || 'Admin'}!</p>
      </motion.div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="stat-card"
        >
          <h3>Total Destinations</h3>
          <div className="stat-number">{stats.totalDestinations}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="stat-card"
        >
          <h3>Cultural Spots</h3>
          <div className="stat-number">{stats.culturalSpots}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <h3>Adventure Spots</h3>
          <div className="stat-number">{stats.adventureSpots}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="stat-card"
        >
          <h3>Easy Destinations</h3>
          <div className="stat-number">{stats.easyDestinations}</div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'destinations' ? 'active' : ''}`}
          onClick={() => setActiveTab('destinations')}
        >
          Manage Destinations
        </button>
        <button 
          className={`tab-btn ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => setActiveTab('add')}
        >
          Add New Destination
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'add' && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="dashboard-card"
          >
            <h2>Add New Destination</h2>
            <form onSubmit={addDestination} className="destination-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Destination Name *</label>
                  <input
                    type="text"
                    value={newDestination.name}
                    onChange={(e) => setNewDestination({...newDestination, name: e.target.value})}
                    required
                    placeholder="Enter destination name"
                  />
                </div>
                <div className="form-group">
                  <label>Location *</label>
                  <input
                    type="text"
                    value={newDestination.location}
                    onChange={(e) => setNewDestination({...newDestination, location: e.target.value})}
                    required
                    placeholder="Enter location"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Type</label>
                  <select
                    value={newDestination.type}
                    onChange={(e) => setNewDestination({...newDestination, type: e.target.value})}
                  >
                    <option value="cultural">Cultural</option>
                    <option value="adventure">Adventure</option>
                    <option value="spiritual">Spiritual</option>
                    <option value="wildlife">Wildlife</option>
                    <option value="trekking">Trekking</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Difficulty</label>
                  <select
                    value={newDestination.difficulty}
                    onChange={(e) => setNewDestination({...newDestination, difficulty: e.target.value})}
                  >
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="challenging">Challenging</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Image URL *</label>
                <input
                  type="url"
                  value={newDestination.image}
                  onChange={(e) => setNewDestination({...newDestination, image: e.target.value})}
                  required
                  placeholder="Enter image URL"
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={newDestination.description}
                  onChange={(e) => setNewDestination({...newDestination, description: e.target.value})}
                  required
                  placeholder="Enter destination description"
                  rows="4"
                />
              </div>

              <button type="submit" className="submit-btn">Add Destination</button>
            </form>
          </motion.div>
        )}

        {activeTab === 'destinations' && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="dashboard-card"
          >
            <h2>Manage Destinations ({destinations.length})</h2>
            <div className="destinations-list">
              {destinations.map((destination, index) => (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="destination-item"
                >
                  <img src={destination.image} alt={destination.name} />
                  <div className="destination-info">
                    <h3>{destination.name}</h3>
                    <p>{destination.description}</p>
                    <div className="destination-meta">
                      <span className="location">📍 {destination.location}</span>
                      <span className={`type ${destination.type}`}>{destination.type}</span>
                      <span className={`difficulty ${destination.difficulty}`}>{destination.difficulty}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteDestination(destination.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;