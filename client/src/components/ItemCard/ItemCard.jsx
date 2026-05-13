import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdLocationOn, MdDateRange } from 'react-icons/md';
import StatusBadge from '../StatusBadge/StatusBadge';
import { getImageUrl, formatDate, truncateText } from '../../utils/helpers';
import './ItemCard.css';

const ItemCard = React.memo(({ item }) => {
  const [imgSrc, setImgSrc] = useState(getImageUrl(item.image, 'item'));

  const handleImageError = useCallback(() => {
    // Use the default item placeholder from our helper
    setImgSrc(getImageUrl(null, 'item'));
  }, []);

  return (
    <motion.div 
      className="item-card glass-card"
      whileHover={{ y: -5 }}
      layout
      transition={{ duration: 0.3 }}
    >
      <div className="card-image-container">
        <img 
          src={imgSrc} 
          alt={item.itemName} 
          className="card-image"
          loading="lazy"
          onError={handleImageError}
        />
        <div className="card-badges">
          <StatusBadge status={item.status} />
          {item.claimStatus !== 'unclaimed' && (
            <StatusBadge status={item.claimStatus} type="claim" />
          )}
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-category">{item.category}</div>
        <h3 className="card-title" title={item.itemName}>
          {truncateText(item.itemName, 40)}
        </h3>
        
        <div className="card-details">
          <div className="detail-item">
            <MdLocationOn className="detail-icon" />
            <span title={item.location}>{truncateText(item.location, 25)}</span>
          </div>
          <div className="detail-item">
            <MdDateRange className="detail-icon" />
            <span>{formatDate(item.date)}</span>
          </div>
        </div>
        
        <Link to={`/items/${item._id}`} className="btn btn-outline btn-full">
          View Details
        </Link>
      </div>
    </motion.div>
  );
});

ItemCard.displayName = 'ItemCard';

export default ItemCard;
