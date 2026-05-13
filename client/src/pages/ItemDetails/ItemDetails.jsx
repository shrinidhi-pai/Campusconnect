import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import itemService from '../../services/itemService';
import { MdLocationOn, MdDateRange, MdPerson, MdBusiness, MdShare, MdArrowBack } from 'react-icons/md';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import Loader from '../../components/Loader/Loader';
import ItemCard from '../../components/ItemCard/ItemCard';
import ClaimModal from '../../components/ClaimModal/ClaimModal';
import { getImageUrl, formatDate } from '../../utils/helpers';
import { toast } from 'react-toastify';
import './ItemDetails.css';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [item, setItem] = useState(null);
  const [similarItems, setSimilarItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchItemDetails = async () => {
    try {
      setLoading(true);
      const [itemData, similarData] = await Promise.all([
        itemService.getItemById(id),
        itemService.getSimilarItems(id)
      ]);
      setItem(itemData);
      setSimilarItems(similarData);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load item details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItemDetails();
    window.scrollTo(0, 0);
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        setIsDeleting(true);
        await itemService.deleteItem(id);
        toast.success('Item deleted successfully');
        navigate('/items');
      } catch (err) {
        toast.error('Failed to delete item');
        setIsDeleting(false);
      }
    }
  };

  const handleResolve = async () => {
    if (window.confirm('Mark this item as resolved?')) {
      try {
        await itemService.resolveItem(id);
        toast.success('Item marked as resolved');
        fetchItemDetails(); // Refresh data
      } catch (err) {
        toast.error('Failed to resolve item');
      }
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `CampusConnect: ${item.itemName}`,
        text: `Check out this ${item.status} item on CampusConnect: ${item.itemName}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  if (loading) return <Loader fullPage />;
  
  if (error || !item) {
    return (
      <div className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '3rem' }}>
          <h2 className="text-danger" style={{ marginBottom: '1rem' }}>Oops!</h2>
          <p>{error || 'Item not found'}</p>
          <Link to="/items" className="btn btn-primary" style={{ marginTop: '2rem' }}>Back to Browse</Link>
        </div>
      </div>
    );
  }

  const isOwner = user && user._id === item.uploadedBy._id;
  const isAdmin = user && user.role === 'admin';

  return (
    <div className="item-details-page container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <MdArrowBack /> Back
      </button>

      <div className="details-grid">
        {/* Left Column: Image */}
        <div className="details-image-section">
          <div className="image-container glass-card">
            <img 
              src={getImageUrl(item.image, 'item')} 
              alt={item.itemName} 
              className="main-image"
            />
          </div>
        </div>

        {/* Right Column: Info */}
        <div className="details-info-section">
          <div className="glass-card info-card">
            <div className="info-header">
              <div className="badges-row">
                <StatusBadge status={item.status} />
                {item.claimStatus !== 'unclaimed' && (
                  <StatusBadge status={item.claimStatus} type="claim" />
                )}
                <span className="category-tag">{item.category}</span>
              </div>
              
              <div className="actions-row">
                <button className="icon-btn" onClick={handleShare} title="Share">
                  <MdShare />
                </button>
              </div>
            </div>

            <h1 className="item-title">{item.itemName}</h1>
            
            <div className="meta-info">
              <div className="meta-item">
                <MdDateRange className="meta-icon" />
                <div>
                  <span className="meta-label">Date {item.status === 'lost' ? 'Lost' : 'Found'}</span>
                  <span className="meta-value">{formatDate(item.date)}</span>
                </div>
              </div>
              
              <div className="meta-item">
                <MdLocationOn className="meta-icon" />
                <div>
                  <span className="meta-label">Location</span>
                  <span className="meta-value">{item.location}</span>
                </div>
              </div>
            </div>

            <div className="description-section">
              <h3>Description</h3>
              <p>{item.description}</p>
            </div>

            <div className="uploader-info glass">
              <img 
                src={getImageUrl(item.uploadedBy.avatar)} 
                alt={item.uploadedBy.name} 
                className="uploader-avatar"
              />
              <div className="uploader-details">
                <span className="meta-label">Posted by</span>
                <span className="uploader-name">{item.uploadedBy.name}</span>
                {(item.department || item.uploadedBy.department) && (
                  <span className="uploader-dept">
                    <MdBusiness /> {item.department || item.uploadedBy.department}
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons-section">
              {!user ? (
                <Link to="/login" state={{ from: window.location.pathname }} className="btn btn-primary btn-full">
                  Login to Claim this Item
                </Link>
              ) : isOwner ? (
                <div className="owner-actions">
                  <div className="owner-badge">You posted this item</div>
                  <div className="action-row">
                    <Link to={`/post-item?edit=${item._id}`} className="btn btn-secondary">Edit</Link>
                    {item.claimStatus !== 'claimed' && (
                       <button className="btn btn-success" onClick={handleResolve}>Mark Resolved</button>
                    )}
                    <button className="btn btn-danger" onClick={handleDelete} disabled={isDeleting}>Delete</button>
                  </div>
                </div>
              ) : isAdmin ? (
                <div className="admin-actions">
                  <button className="btn btn-danger btn-full" onClick={handleDelete} disabled={isDeleting}>
                    Delete Post (Admin)
                  </button>
                </div>
              ) : item.claimStatus !== 'claimed' ? (
                <button 
                  className="btn btn-primary btn-full btn-claim"
                  onClick={() => setIsClaimModalOpen(true)}
                  disabled={item.claimStatus === 'pending'}
                >
                  {item.claimStatus === 'pending' ? 'Claim Pending Review' : 'Claim this Item'}
                </button>
              ) : (
                <div className="claimed-badge">This item has been returned</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Items Section */}
      {similarItems.length > 0 && (
        <div className="similar-items-section">
          <h2 className="section-title" style={{ textAlign: 'left' }}>Similar Items</h2>
          <div className="similar-items-grid">
            {similarItems.map(simItem => (
              <ItemCard key={simItem._id} item={simItem} />
            ))}
          </div>
        </div>
      )}

      {/* Claim Modal */}
      {isClaimModalOpen && (
        <ClaimModal 
          isOpen={isClaimModalOpen} 
          onClose={() => setIsClaimModalOpen(false)} 
          item={item}
          onSuccess={fetchItemDetails}
        />
      )}
    </div>
  );
};

export default ItemDetails;
