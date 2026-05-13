import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar/Sidebar';
import { MdPerson, MdEmail, MdBusiness, MdPhone, MdCloudUpload, MdEdit, MdSave } from 'react-icons/md';
import { getImageUrl } from '../../utils/helpers';
import { toast } from 'react-toastify';
import '../Dashboard/Dashboard.css';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    department: user?.department || '',
    contact: user?.contact || '',
    password: '',
    confirmPassword: ''
  });
  const [avatar, setAvatar] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(getImageUrl(user?.avatar));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image size should be less than 2MB');
        return;
      }
      setAvatar(file);
      setPreviewUrl(URL.createObjectURL(file));
      setIsEditing(true); // Automatically switch to edit mode if they pick an image
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setIsSubmitting(true);
    
    const submitData = {
      name: formData.name,
      department: formData.department,
      contact: formData.contact
    };
    
    if (formData.password) {
      submitData.password = formData.password;
    }
    
    if (avatar) {
      submitData.avatar = avatar;
    }
    
    const result = await updateProfile(submitData);
    
    if (result.success) {
      setIsEditing(false);
      setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
      setAvatar(null);
    }
    
    setIsSubmitting(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setFormData({
      name: user?.name || '',
      department: user?.department || '',
      contact: user?.contact || '',
      password: '',
      confirmPassword: ''
    });
    setAvatar(null);
    setPreviewUrl(getImageUrl(user?.avatar));
  };

  if (!user) return null;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Profile Settings</h1>
          <p>Manage your account details and preferences.</p>
        </div>

        <motion.div 
          className="profile-container glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="profile-header">
            <div className="profile-avatar-section">
              <div className="avatar-wrapper">
                <img src={previewUrl} alt="Profile" className="profile-avatar-large" />
                {isEditing && (
                  <label className="avatar-edit-btn">
                    <MdCloudUpload />
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleAvatarChange} 
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </div>
              <div className="profile-titles">
                <h2>{user.name}</h2>
                <span className="role-badge">{user.role}</span>
              </div>
            </div>
            
            {!isEditing && (
              <button className="btn btn-outline" onClick={() => setIsEditing(true)}>
                <MdEdit /> Edit Profile
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-section">
              <h3>Personal Information</h3>
              <div className="form-grid">
                <div className="form-group icon-input">
                  <MdPerson className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    required
                  />
                </div>
                
                <div className="form-group icon-input">
                  <MdEmail className="input-icon" />
                  <input
                    type="email"
                    className="form-control"
                    value={user.email}
                    disabled
                    title="Email cannot be changed"
                  />
                </div>
                
                <div className="form-group icon-input">
                  <MdBusiness className="input-icon" />
                  <input
                    type="text"
                    name="department"
                    className="form-control"
                    placeholder="Department / Major"
                    value={formData.department}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                
                <div className="form-group icon-input">
                  <MdPhone className="input-icon" />
                  <input
                    type="text"
                    name="contact"
                    className="form-control"
                    placeholder="Contact Number"
                    value={formData.contact}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </div>

            {isEditing && (
              <motion.div 
                className="form-section"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
              >
                <h3>Change Password</h3>
                <p className="form-hint">Leave blank if you don't want to change your password.</p>
                <div className="form-grid">
                  <div className="form-group">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="New Password"
                      value={formData.password}
                      onChange={handleChange}
                      minLength="6"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      placeholder="Confirm New Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      minLength="6"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {isEditing && (
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={cancelEdit} disabled={isSubmitting}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  <MdSave /> {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
