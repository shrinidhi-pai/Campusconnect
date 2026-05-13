import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { MdPerson, MdEmail, MdLock, MdBusiness, MdPhone, MdCloudUpload } from 'react-icons/md';
import { toast } from 'react-toastify';
import '../Login/Login.css'; // Base auth page styles (.auth-page, .auth-container, etc.)
import './Register.css'; // Register-specific overrides

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    contact: ''
  });
  const [avatar, setAvatar] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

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
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    setIsSubmitting(true);
    
    const submitData = { ...formData };
    delete submitData.confirmPassword;
    if (avatar) {
      submitData.avatar = avatar;
    }
    
    const result = await register(submitData);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page register-page">
      <div className="auth-container register-container">
        <motion.div 
          className="auth-card glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="auth-header">
            <h2>Create Account</h2>
            <p>Join CampusConnect to report or find lost items</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form register-form">
            <div className="avatar-upload-section">
              <div className="avatar-preview">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" />
                ) : (
                  <div className="avatar-placeholder"><MdPerson /></div>
                )}
              </div>
              <div className="avatar-upload-btn">
                <label htmlFor="avatar-upload" className="btn btn-outline btn-sm">
                  <MdCloudUpload /> Upload Photo
                </label>
                <input 
                  type="file" 
                  id="avatar-upload" 
                  accept="image/*" 
                  onChange={handleAvatarChange} 
                  style={{ display: 'none' }} 
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group icon-input">
                <MdPerson className="input-icon" />
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group icon-input">
                <MdEmail className="input-icon" />
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group icon-input">
                <MdLock className="input-icon" />
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password *"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="6"
                  required
                />
              </div>
              
              <div className="form-group icon-input">
                <MdLock className="input-icon" />
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm Password *"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  minLength="6"
                  required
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
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary btn-full mt-4"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>
          
          <div className="auth-footer">
            <p>Already have an account? <Link to="/login">Login</Link></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
