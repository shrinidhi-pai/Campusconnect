import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import adminService from '../../services/adminService';
import Sidebar from '../../components/Sidebar/Sidebar';
import Loader from '../../components/Loader/Loader';
import { MdPeople, MdPerson, MdInventory, MdWarning, MdGavel, MdDelete, MdBlock } from 'react-icons/md';
import { toast } from 'react-toastify';
import { formatDate, getImageUrl } from '../../utils/helpers';
import '../Dashboard/Dashboard.css';
import './AdminPanel.css';

const AdminPanel = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsData, usersData] = await Promise.all([
        adminService.getAdminStats(),
        adminService.getUsers({ limit: 10 })
      ]);
      setStats(statsData);
      setUsers(usersData.users);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleBanUser = async (userId) => {
    if (window.confirm('Are you sure you want to change this user\'s ban status?')) {
      try {
        const res = await adminService.banUser(userId);
        toast.success(res.message);
        fetchAdminData();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to update user');
      }
    }
  };

  if (loading) return <div className="dashboard-layout"><Sidebar /><div className="dashboard-content"><Loader /></div></div>;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Platform overview and user management.</p>
        </div>

        <motion.div 
          className="admin-stats-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="admin-stat-card glass-card">
            <div className="admin-stat-icon users">
              <MdPeople />
            </div>
            <div className="admin-stat-info">
              <h3>{stats?.totalUsers || 0}</h3>
              <p>Total Users</p>
            </div>
          </div>
          
          <div className="admin-stat-card glass-card">
            <div className="admin-stat-icon items">
              <MdInventory />
            </div>
            <div className="admin-stat-info">
              <h3>{stats?.totalItems || 0}</h3>
              <p>Total Items</p>
            </div>
          </div>
          
          <div className="admin-stat-card glass-card">
            <div className="admin-stat-icon claims">
              <MdGavel />
            </div>
            <div className="admin-stat-info">
              <h3>{stats?.pendingClaims || 0}</h3>
              <p>Pending Claims</p>
            </div>
          </div>
          
          <div className="admin-stat-card glass-card">
            <div className="admin-stat-icon reports">
              <MdWarning />
            </div>
            <div className="admin-stat-info">
              <h3>{stats?.totalReports || 0}</h3>
              <p>Reports</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="admin-section glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="section-header">
            <h2>Recent Users</h2>
          </div>
          
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>
                      <div className="table-user-info">
                        <div className="table-avatar">
                          {user.avatar ? (
                            <img src={getImageUrl(user.avatar)} alt="" />
                          ) : (
                            <div className="avatar-placeholder"><MdPerson /></div>
                          )}
                        </div>
                        <div>
                          <p className="table-name">{user.name}</p>
                          <p className="table-email">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`role-badge ${user.role}`}>{user.role}</span>
                    </td>
                    <td>{formatDate(user.createdAt)}</td>
                    <td>
                      <span className={`status-badge ${user.isBanned ? 'banned' : 'active'}`}>
                        {user.isBanned ? 'Banned' : 'Active'}
                      </span>
                    </td>
                    <td>
                      {user.role !== 'admin' && (
                        <button 
                          className={`btn-icon ${user.isBanned ? 'text-success' : 'text-danger'}`}
                          title={user.isBanned ? "Unban User" : "Ban User"}
                          onClick={() => handleBanUser(user._id)}
                        >
                          <MdBlock />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminPanel;
