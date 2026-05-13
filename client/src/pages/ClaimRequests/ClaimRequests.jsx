import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import claimService from '../../services/claimService';
import Sidebar from '../../components/Sidebar/Sidebar';
import Loader from '../../components/Loader/Loader';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { getImageUrl, formatDate } from '../../utils/helpers';
import { toast } from 'react-toastify';
import '../Dashboard/Dashboard.css';
import './ClaimRequests.css';

const ClaimRequests = () => {
  const [activeTab, setActiveTab] = useState('incoming');
  const [incomingClaims, setIncomingClaims] = useState([]);
  const [myClaims, setMyClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchClaims = async () => {
    try {
      setLoading(true);
      const [incoming, my] = await Promise.all([
        claimService.getIncomingClaims(),
        claimService.getUserClaims()
      ]);
      setIncomingClaims(incoming);
      setMyClaims(my);
    } catch (error) {
      toast.error('Failed to load claim requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  const handleApprove = async (claimId) => {
    if (window.confirm('Are you sure you want to approve this claim? Other pending claims for this item will be rejected.')) {
      try {
        await claimService.approveClaim(claimId);
        toast.success('Claim approved successfully');
        fetchClaims();
      } catch (error) {
        toast.error('Failed to approve claim');
      }
    }
  };

  const handleReject = async (claimId) => {
    if (window.confirm('Are you sure you want to reject this claim?')) {
      try {
        await claimService.rejectClaim(claimId);
        toast.success('Claim rejected');
        fetchClaims();
      } catch (error) {
        toast.error('Failed to reject claim');
      }
    }
  };

  if (loading) return <div className="dashboard-layout"><Sidebar /><div className="dashboard-content"><Loader /></div></div>;

  const currentClaims = activeTab === 'incoming' ? incomingClaims : myClaims;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Claim Requests</h1>
          <p>Manage incoming claims or track your submitted requests.</p>
        </div>

        <div className="tabs-container">
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'incoming' ? 'active' : ''}`}
              onClick={() => setActiveTab('incoming')}
            >
              Requests Received
              {incomingClaims.filter(c => c.status === 'pending').length > 0 && (
                <span className="badge-count">
                  {incomingClaims.filter(c => c.status === 'pending').length}
                </span>
              )}
            </button>
            <button 
              className={`tab-btn ${activeTab === 'my' ? 'active' : ''}`}
              onClick={() => setActiveTab('my')}
            >
              Requests Sent
            </button>
          </div>
        </div>

        <div className="claims-list">
          {currentClaims.length === 0 ? (
            <div className="empty-state glass-card">
              <div className="empty-icon">📝</div>
              <h3>No {activeTab === 'incoming' ? 'Incoming' : 'Sent'} Requests</h3>
              <p>
                {activeTab === 'incoming' 
                  ? 'You haven\'t received any claim requests on your items yet.' 
                  : 'You haven\'t submitted any claim requests for items.'}
              </p>
            </div>
          ) : (
            currentClaims.map((claim) => (
              <motion.div 
                key={claim._id} 
                className="claim-card glass-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="claim-header">
                  <div className="claim-item-info">
                    <img 
                      src={getImageUrl(claim.item?.image, 'item')} 
                      alt="Item" 
                      className="claim-item-img"
                    />
                    <div>
                      <h4><Link to={`/items/${claim.item?._id}`}>{claim.item?.itemName || 'Deleted Item'}</Link></h4>
                      <p className="claim-date">Requested on {formatDate(claim.createdAt)}</p>
                    </div>
                  </div>
                  <div className="claim-status-badge">
                    <StatusBadge status={claim.status} type="claim" />
                  </div>
                </div>

                <div className="claim-body">
                  <div className="claim-user-info">
                    <h5>{activeTab === 'incoming' ? 'Requested By' : 'Owner'}</h5>
                    <div className="user-profile">
                      <img 
                        src={activeTab === 'incoming' 
                          ? getImageUrl(claim.requestedBy?.avatar) 
                          : getImageUrl(null)
                        } 
                        alt="User" 
                      />
                      <div>
                        <p className="user-name">{activeTab === 'incoming' ? claim.requestedBy?.name : 'Unknown User'}</p>
                        {activeTab === 'incoming' && (
                          <p className="user-contact">{claim.requestedBy?.email}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="claim-proof">
                    <h5>Proof Description</h5>
                    <div className="proof-text glass">
                      <p>{claim.proofDescription}</p>
                    </div>
                    
                    {claim.proofImage && (
                      <div className="proof-image-container">
                        <h5>Supporting Image</h5>
                        <a href={getImageUrl(claim.proofImage)} target="_blank" rel="noopener noreferrer">
                          <img 
                            src={getImageUrl(claim.proofImage)} 
                            alt="Proof" 
                            className="proof-img" 
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {activeTab === 'incoming' && claim.status === 'pending' && (
                  <div className="claim-actions">
                    <button 
                      className="btn btn-outline text-danger" 
                      onClick={() => handleReject(claim._id)}
                    >
                      Reject Claim
                    </button>
                    <button 
                      className="btn btn-primary" 
                      onClick={() => handleApprove(claim._id)}
                    >
                      Approve & Verify
                    </button>
                  </div>
                )}
                
                {activeTab === 'incoming' && claim.status === 'approved' && (
                  <div className="claim-actions success">
                    <p>Contact the user at <strong>{claim.requestedBy?.email}</strong> {claim.requestedBy?.contact ? `or ${claim.requestedBy.contact}` : ''} to return the item.</p>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ClaimRequests;
