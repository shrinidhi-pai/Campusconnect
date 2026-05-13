import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import itemService from '../../services/itemService';
import claimService from '../../services/claimService';
import Loader from '../../components/Loader/Loader';
import Sidebar from '../../components/Sidebar/Sidebar';
import { getImageUrl } from '../../utils/helpers';
import { MdListAlt, MdSearch, MdCheckCircle, MdPendingActions } from 'react-icons/md';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalItems: 0, lostItems: 0, foundItems: 0, claimedItems: 0 });
  const [recentClaims, setRecentClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsData, claimsData] = await Promise.all([
          itemService.getStats(),
          claimService.getIncomingClaims()
        ]);
        
        setStats(statsData.user || { totalItems: 0, lostItems: 0, foundItems: 0, claimedItems: 0 });
        setRecentClaims(claimsData.slice(0, 5)); // Just show recent 5
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-content">
        <motion.div 
          className="dashboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Welcome back, {user?.name.split(' ')[0]}!</h1>
          <p>Here is an overview of your activity on CampusConnect.</p>
        </motion.div>
        
        <motion.div 
          className="stats-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, staggerChildren: 0.1 }}
        >
          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper blue">
              <MdListAlt />
            </div>
            <div className="stat-info">
              <h3>{stats.totalItems}</h3>
              <p>Total Posts</p>
            </div>
          </div>
          
          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper red">
              <MdSearch />
            </div>
            <div className="stat-info">
              <h3>{stats.lostItems}</h3>
              <p>Lost Items</p>
            </div>
          </div>
          
          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper green">
              <MdCheckCircle />
            </div>
            <div className="stat-info">
              <h3>{stats.foundItems}</h3>
              <p>Found Items</p>
            </div>
          </div>
          
          <div className="stat-card glass-card">
            <div className="stat-icon-wrapper yellow">
              <MdPendingActions />
            </div>
            <div className="stat-info">
              <h3>{stats.claimedItems}</h3>
              <p>Resolved</p>
            </div>
          </div>
        </motion.div>
        
        <div className="dashboard-grid">
          <motion.div 
            className="dashboard-section glass-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="section-header">
              <h2>Recent Claim Requests</h2>
            </div>
            
            <div className="recent-activity">
              {recentClaims.length > 0 ? (
                <ul className="activity-list">
                  {recentClaims.map(claim => (
                    <li key={claim._id} className="activity-item">
                      <div className="activity-icon">
                        <img src={getImageUrl(claim.requestedBy?.avatar)} alt="user" />
                      </div>
                      <div className="activity-details">
                        <p><strong>{claim.requestedBy.name}</strong> requested to claim <strong>{claim.item.itemName}</strong></p>
                        <span className={`status-text ${claim.status}`}>{claim.status}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-activity">
                  <p>No recent claim requests on your items.</p>
                </div>
              )}
            </div>
          </motion.div>
          
          <motion.div 
            className="dashboard-section glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="section-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="quick-actions">
              <a href="/post-item" className="btn btn-primary action-btn">Report Lost Item</a>
              <a href="/post-item" className="btn btn-secondary action-btn">Report Found Item</a>
              <a href="/items" className="btn btn-outline action-btn">Browse All Items</a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
