import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  MdDashboard, 
  MdAddCircle, 
  MdList, 
  MdAssignment, 
  MdPerson, 
  MdAdminPanelSettings 
} from 'react-icons/md';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar glass-card">
      <div className="sidebar-header">
        <h3>Dashboard Menu</h3>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" end className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <MdDashboard className="sidebar-icon" />
          <span>Overview</span>
        </NavLink>
        
        <NavLink to="/post-item" className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <MdAddCircle className="sidebar-icon" />
          <span>Post Item</span>
        </NavLink>
        
        <NavLink to="/dashboard/my-items" className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <MdList className="sidebar-icon" />
          <span>My Items</span>
        </NavLink>
        
        <NavLink to="/claims" className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <MdAssignment className="sidebar-icon" />
          <span>Claim Requests</span>
        </NavLink>
        
        <NavLink to="/profile" className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <MdPerson className="sidebar-icon" />
          <span>Profile Settings</span>
        </NavLink>
        
        {user?.role === 'admin' && (
          <>
            <div className="sidebar-divider"></div>
            <div className="sidebar-section-title">Admin</div>
            
            <NavLink to="/admin" end className={({isActive}) => isActive ? "sidebar-link active admin" : "sidebar-link admin"}>
              <MdAdminPanelSettings className="sidebar-icon" />
              <span>Admin Panel</span>
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
