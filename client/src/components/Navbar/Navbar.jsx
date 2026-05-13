import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getImageUrl } from '../../utils/helpers';
import { MdNotifications, MdMenu, MdClose, MdAdminPanelSettings } from 'react-icons/md';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Campus<span>Connect</span>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/items" className="nav-link">Browse Items</Link>
          <Link to="/about" className="nav-link">About</Link>
        </div>

        {/* Auth Section */}
        <div className="nav-auth">
          {user ? (
            <div className="user-section">
              <Link to="/claims" className="notification-icon" title="View Claims">
                <MdNotifications />
                {/* <span className="badge-count">2</span> */}
              </Link>
              
              <div className="profile-dropdown-container" ref={dropdownRef}>
                <img 
                  src={getImageUrl(user.avatar)} 
                  alt="Profile" 
                  className="nav-avatar"
                  onClick={toggleProfile}
                />
                
                {isProfileOpen && (
                  <div className="profile-dropdown glass-card">
                    <div className="dropdown-header">
                      <p className="user-name">{user.name}</p>
                      <p className="user-email">{user.email}</p>
                    </div>
                    <Link to="/dashboard" className="dropdown-item" onClick={() => setIsProfileOpen(false)}>Dashboard</Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsProfileOpen(false)}>Profile</Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="dropdown-item admin-link" onClick={() => setIsProfileOpen(false)}>
                        <MdAdminPanelSettings /> Admin Panel
                      </Link>
                    )}
                    <button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="mobile-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <MdClose /> : <MdMenu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu glass-card">
          <Link to="/" className="mobile-link" onClick={toggleMenu}>Home</Link>
          <Link to="/items" className="mobile-link" onClick={toggleMenu}>Browse Items</Link>
          <Link to="/about" className="mobile-link" onClick={toggleMenu}>About</Link>
          
          {user ? (
             <>
               <div className="mobile-divider"></div>
               <Link to="/dashboard" className="mobile-link" onClick={toggleMenu}>Dashboard</Link>
               <Link to="/profile" className="mobile-link" onClick={toggleMenu}>Profile</Link>
               {user.role === 'admin' && (
                  <Link to="/admin" className="mobile-link admin-link" onClick={toggleMenu}>Admin Panel</Link>
               )}
               <button className="mobile-link text-danger" onClick={() => { handleLogout(); toggleMenu(); }}>Logout</button>
             </>
          ) : (
             <>
               <div className="mobile-divider"></div>
               <Link to="/login" className="mobile-link" onClick={toggleMenu}>Login</Link>
               <Link to="/register" className="mobile-link" onClick={toggleMenu}>Sign Up</Link>
             </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
