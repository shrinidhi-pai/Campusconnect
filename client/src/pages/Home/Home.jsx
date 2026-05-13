import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdSearch, MdAddCircleOutline, MdSecurity, MdSpeed, MdPeople } from 'react-icons/md';
import itemService from '../../services/itemService';
import ItemCard from '../../components/ItemCard/ItemCard';
import Loader from '../../components/Loader/Loader';
import './Home.css';

const Home = () => {
  const [recentItems, setRecentItems] = useState([]);
  const [stats, setStats] = useState({ totalItems: 0, resolvedItems: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [itemsRes, statsRes] = await Promise.all([
          itemService.getItems({ limit: 4 }),
          itemService.getStats()
        ]);
        
        setRecentItems(itemsRes.items);
        setStats(statsRes.global || { totalItems: 0, resolvedItems: 0 });
      } catch (error) {
        console.error('Failed to load home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
        
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Never Lose What <span>Matters</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            The fastest and most secure way to connect lost items with their rightful owners across campus.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link to="/post-item" className="btn btn-primary btn-lg">
              <MdAddCircleOutline /> Report an Item
            </Link>
            <Link to="/items" className="btn btn-secondary btn-lg">
              <MdSearch /> Browse Items
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card glass-card">
              <h3>{stats.totalItems}+</h3>
              <p>Items Reported</p>
            </div>
            <div className="stat-card glass-card">
              <h3>{stats.resolvedItems}+</h3>
              <p>Items Returned</p>
            </div>
            <div className="stat-card glass-card">
              <h3>98%</h3>
              <p>Success Rate</p>
            </div>
            <div className="stat-card glass-card">
              <h3>24/7</h3>
              <p>Active Platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          
          <div className="features-grid">
            <motion.div 
              className="feature-card glass-card"
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon-wrapper">
                <MdAddCircleOutline className="feature-icon" />
              </div>
              <h3>1. Report Item</h3>
              <p>Found something or lost something? Create a quick post with details and an image.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card glass-card"
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon-wrapper">
                <MdSearch className="feature-icon" />
              </div>
              <h3>2. Browse & Search</h3>
              <p>Use our powerful search to find your lost item among the recently found items.</p>
            </motion.div>
            
            <motion.div 
              className="feature-card glass-card"
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon-wrapper">
                <MdSecurity className="feature-icon" />
              </div>
              <h3>3. Secure Claim</h3>
              <p>Submit proof of ownership securely. Once verified, get your item back!</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recent Items Section */}
      <section className="recent-items-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Recently Added Items</h2>
            <Link to="/items" className="btn btn-outline">View All</Link>
          </div>
          
          {loading ? (
            <Loader />
          ) : (
            <div className="items-grid">
              {recentItems.length > 0 ? (
                recentItems.map(item => (
                  <ItemCard key={item._id} item={item} />
                ))
              ) : (
                <div className="empty-state">
                  <p>No items reported yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
