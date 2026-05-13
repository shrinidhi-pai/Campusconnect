import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import itemService from '../../services/itemService';
import Sidebar from '../../components/Sidebar/Sidebar';
import Loader from '../../components/Loader/Loader';
import ItemCard from '../../components/ItemCard/ItemCard';
import { toast } from 'react-toastify';
import '../Dashboard/Dashboard.css';
import './MyItems.css';

const MyItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyItems = async () => {
    try {
      setLoading(true);
      const res = await itemService.getMyItems();
      setItems(res);
    } catch (error) {
      toast.error('Failed to load your items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyItems();
  }, []);

  if (loading) return <div className="dashboard-layout"><Sidebar /><div className="dashboard-content"><Loader /></div></div>;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>My Items</h1>
          <p>Manage the lost and found items you have reported.</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-state glass-card">
            <div className="empty-icon">📦</div>
            <h3>No Items Posted</h3>
            <p>You haven't reported any lost or found items yet.</p>
            <Link to="/post-item" className="btn btn-primary mt-4">Post an Item</Link>
          </div>
        ) : (
          <motion.div 
            className="my-items-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {items.map(item => (
              <ItemCard key={item._id} item={item} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyItems;
