import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdClose, MdCloudUpload } from 'react-icons/md';
import { toast } from 'react-toastify';
import claimService from '../../services/claimService';
import './ClaimModal.css';

const ClaimModal = ({ isOpen, onClose, item, onSuccess }) => {
  const [proofDescription, setProofDescription] = useState('');
  const [proofImage, setProofImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size should be less than 5MB');
        return;
      }
      setProofImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!proofDescription.trim()) {
      toast.error('Please provide a description to prove ownership');
      return;
    }

    try {
      setIsSubmitting(true);
      const formData = {
        proofDescription,
      };
      if (proofImage) {
        formData.proofImage = proofImage;
      }

      await claimService.submitClaim(item._id, formData);
      toast.success('Claim request submitted successfully');
      
      // Reset and close
      setProofDescription('');
      setProofImage(null);
      setPreviewUrl('');
      
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit claim request');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-content glass-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="modal-header">
              <h2>Claim Item</h2>
              <button className="close-btn" onClick={onClose}><MdClose /></button>
            </div>
            
            <div className="modal-body">
              <div className="claim-item-info">
                <p>You are requesting to claim:</p>
                <strong>{item.itemName}</strong>
              </div>
              
              <form onSubmit={handleSubmit} id="claimForm">
                <div className="form-group">
                  <label className="form-label">Proof of Ownership Description *</label>
                  <p className="form-hint">Describe specific details about the item that only the owner would know (e.g., scratches, contents, wallpaper, MAC address).</p>
                  <textarea 
                    className="form-control" 
                    rows="4" 
                    value={proofDescription}
                    onChange={(e) => setProofDescription(e.target.value)}
                    placeholder="Provide detailed proof here..."
                    required
                  ></textarea>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Supporting Image (Optional)</label>
                  <p className="form-hint">Upload a picture of you with the item, an old receipt, or box.</p>
                  
                  <div className="upload-container">
                    {previewUrl ? (
                      <div className="image-preview-container">
                        <img src={previewUrl} alt="Preview" className="image-preview" />
                        <button 
                          type="button" 
                          className="btn-remove-image"
                          onClick={() => {
                            setProofImage(null);
                            setPreviewUrl('');
                          }}
                        >
                          <MdClose />
                        </button>
                      </div>
                    ) : (
                      <label className="upload-label">
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="upload-input" 
                          onChange={handleImageChange}
                        />
                        <div className="upload-content">
                          <MdCloudUpload className="upload-icon" />
                          <span>Click to upload or drag & drop</span>
                          <span className="upload-limit">Max size: 5MB</span>
                        </div>
                      </label>
                    )}
                  </div>
                </div>
              </form>
            </div>
            
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </button>
              <button type="submit" form="claimForm" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Claim Request'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ClaimModal;
