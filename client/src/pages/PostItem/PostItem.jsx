import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import itemService from '../../services/itemService';
import Sidebar from '../../components/Sidebar/Sidebar';
import { itemCategories, getImageUrl } from '../../utils/helpers';
import { 
  MdCloudUpload, MdClose, MdSearch, MdCheckCircle, 
  MdCategory, MdDateRange, MdLocationOn, MdDescription,
  MdLabel, MdImage, MdArrowForward, MdArrowBack
} from 'react-icons/md';
import { toast } from 'react-toastify';
import '../Dashboard/Dashboard.css';
import './PostItem.css';

const PostItem = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const editId = searchParams.get('edit');

  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    category: '',
    status: 'lost',
    date: new Date().toISOString().split('T')[0],
    location: '',
    department: user?.department || ''
  });
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!editId);
  const [isDragOver, setIsDragOver] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { label: 'Type', icon: <MdSearch /> },
    { label: 'Details', icon: <MdLabel /> },
    { label: 'Photo', icon: <MdImage /> },
  ];

  useEffect(() => {
    if (editId) {
      const fetchItem = async () => {
        try {
          const item = await itemService.getItemById(editId);
          if (item.uploadedBy._id !== user._id && user.role !== 'admin') {
            toast.error('Not authorized to edit this item');
            navigate('/dashboard/my-items');
            return;
          }
          
          setFormData({
            itemName: item.itemName,
            description: item.description,
            category: item.category,
            status: item.status,
            date: new Date(item.date).toISOString().split('T')[0],
            location: item.location,
            department: item.department || ''
          });
          
          if (item.image) {
            setPreviewUrl(getImageUrl(item.image, 'item'));
          }
        } catch (error) {
          toast.error('Failed to load item details');
          navigate('/dashboard');
        } finally {
          setIsLoading(false);
        }
      };
      fetchItem();
    }
  }, [editId, user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      toast.error('Please upload an image file');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const removeImage = () => {
    setImage(null);
    setPreviewUrl('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData = { ...formData };
      if (image) {
        submitData.image = image;
      }

      if (editId) {
        await itemService.updateItem(editId, submitData);
        toast.success('Item updated successfully');
        navigate(`/items/${editId}`);
      } else {
        const res = await itemService.createItem(submitData);
        toast.success('Item posted successfully');
        navigate(`/items/${res._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
      setIsSubmitting(false);
    }
  };

  const canProceed = () => {
    if (activeStep === 0) return true;
    if (activeStep === 1) return formData.itemName && formData.category && formData.description && formData.date && formData.location;
    return true;
  };

  if (isLoading) return <div className="dashboard-layout"><Sidebar /><div className="dashboard-content"><div className="post-loading"><div className="post-loading-spinner" /></div></div></div>;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-content">
        <motion.div 
          className="post-item-page"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Page Header */}
          <div className="post-page-header">
            <div className="post-header-text">
              <h1>{editId ? '✏️ Edit Item' : '📢 Post an Item'}</h1>
              <p>{editId ? 'Update the details of your item listing' : 'Help the community by reporting a lost or found item'}</p>
            </div>
          </div>

          {/* Stepper */}
          <div className="post-stepper">
            {steps.map((step, index) => (
              <React.Fragment key={step.label}>
                <button 
                  className={`stepper-step ${activeStep === index ? 'active' : ''} ${activeStep > index ? 'completed' : ''}`}
                  onClick={() => setActiveStep(index)}
                  type="button"
                >
                  <div className="stepper-icon">
                    {activeStep > index ? <MdCheckCircle /> : step.icon}
                  </div>
                  <span className="stepper-label">{step.label}</span>
                </button>
                {index < steps.length - 1 && (
                  <div className={`stepper-line ${activeStep > index ? 'completed' : ''}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="post-form-container">
            <AnimatePresence mode="wait">
              {/* Step 0: Status Selection */}
              {activeStep === 0 && (
                <motion.div 
                  key="step-0"
                  className="post-step-content"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="step-header">
                    <h2>What happened?</h2>
                    <p>Tell us whether you lost or found an item</p>
                  </div>

                  <div className="status-cards">
                    <label className={`status-card ${formData.status === 'lost' ? 'active lost' : ''}`}>
                      <input 
                        type="radio" name="status" value="lost" 
                        checked={formData.status === 'lost'} onChange={handleChange}
                      />
                      <div className="status-card-inner">
                        <div className="status-emoji">🔍</div>
                        <h3>I Lost Something</h3>
                        <p>Report an item you've lost on campus so others can help you find it</p>
                        <div className="status-check">
                          <MdCheckCircle />
                        </div>
                      </div>
                    </label>

                    <label className={`status-card ${formData.status === 'found' ? 'active found' : ''}`}>
                      <input 
                        type="radio" name="status" value="found" 
                        checked={formData.status === 'found'} onChange={handleChange}
                      />
                      <div className="status-card-inner">
                        <div className="status-emoji">🎉</div>
                        <h3>I Found Something</h3>
                        <p>Report an item you've found so the owner can claim it back</p>
                        <div className="status-check">
                          <MdCheckCircle />
                        </div>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}

              {/* Step 1: Item Details */}
              {activeStep === 1 && (
                <motion.div 
                  key="step-1"
                  className="post-step-content"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="step-header">
                    <h2>Item Details</h2>
                    <p>Provide as much detail as possible to help identify the item</p>
                  </div>

                  <div className="post-form-grid">
                    <div className="post-field full-width">
                      <label className="post-field-label">
                        <MdLabel className="field-icon" /> Item Name
                        <span className="required">*</span>
                      </label>
                      <input
                        type="text" name="itemName" className="post-field-input"
                        placeholder="E.g., Blue Honda Car Keys, Silver MacBook Pro"
                        value={formData.itemName} onChange={handleChange} required
                      />
                    </div>

                    <div className="post-field">
                      <label className="post-field-label">
                        <MdCategory className="field-icon" /> Category
                        <span className="required">*</span>
                      </label>
                      <select
                        name="category" className="post-field-input post-field-select"
                        value={formData.category} onChange={handleChange} required
                      >
                        <option value="">Select a category</option>
                        {itemCategories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="post-field">
                      <label className="post-field-label">
                        <MdDateRange className="field-icon" /> Date {formData.status === 'lost' ? 'Lost' : 'Found'}
                        <span className="required">*</span>
                      </label>
                      <input
                        type="date" name="date" className="post-field-input"
                        value={formData.date} onChange={handleChange} required
                      />
                    </div>

                    <div className="post-field full-width">
                      <label className="post-field-label">
                        <MdLocationOn className="field-icon" /> Location
                        <span className="required">*</span>
                      </label>
                      <input
                        type="text" name="location" className="post-field-input"
                        placeholder="E.g., Library 2nd Floor, Main Cafeteria, Room 301"
                        value={formData.location} onChange={handleChange} required
                      />
                    </div>

                    <div className="post-field full-width">
                      <label className="post-field-label">
                        <MdDescription className="field-icon" /> Description
                        <span className="required">*</span>
                      </label>
                      <textarea
                        name="description" className="post-field-input post-field-textarea" rows="4"
                        placeholder="Describe the item in detail — color, brand, size, unique marks, contents, etc."
                        value={formData.description} onChange={handleChange} required
                      />
                      <span className="field-hint">{formData.description.length}/500 characters</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Image Upload */}
              {activeStep === 2 && (
                <motion.div 
                  key="step-2"
                  className="post-step-content"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="step-header">
                    <h2>Add a Photo</h2>
                    <p>A clear photo significantly increases the chance of matching the item</p>
                  </div>

                  <div className="upload-zone-wrapper">
                    {previewUrl ? (
                      <motion.div 
                        className="preview-card"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        <img src={previewUrl} alt="Preview" className="preview-image" />
                        <div className="preview-overlay">
                          <button type="button" className="preview-remove-btn" onClick={removeImage}>
                            <MdClose /> Remove Photo
                          </button>
                        </div>
                        <div className="preview-badge">
                          <MdCheckCircle /> Photo Added
                        </div>
                      </motion.div>
                    ) : (
                      <label 
                        className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                      >
                        <input 
                          type="file" accept="image/*" 
                          className="upload-hidden-input" 
                          onChange={handleImageChange}
                        />
                        <div className="upload-zone-content">
                          <motion.div 
                            className="upload-zone-icon"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                          >
                            <MdCloudUpload />
                          </motion.div>
                          <h3>Drag & drop your photo here</h3>
                          <p>or <span className="upload-browse-text">browse files</span> from your device</p>
                          <div className="upload-formats">
                            <span>JPG</span>
                            <span>PNG</span>
                            <span>WEBP</span>
                            <span className="upload-max">Max 5MB</span>
                          </div>
                        </div>
                      </label>
                    )}
                  </div>

                  <div className="upload-tip">
                    <span className="tip-icon">💡</span>
                    <span>This step is optional, but a photo makes your post 3x more likely to get a match!</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="post-nav-actions">
              <div className="nav-left">
                {activeStep > 0 && (
                  <button 
                    type="button" className="btn post-btn-back"
                    onClick={() => setActiveStep(prev => prev - 1)}
                  >
                    <MdArrowBack /> Back
                  </button>
                )}
                <button 
                  type="button" className="btn post-btn-cancel"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
              </div>

              <div className="nav-right">
                {activeStep < steps.length - 1 ? (
                  <button 
                    type="button" 
                    className="btn post-btn-next"
                    onClick={() => setActiveStep(prev => prev + 1)}
                    disabled={!canProceed()}
                  >
                    Next Step <MdArrowForward />
                  </button>
                ) : (
                  <button 
                    type="submit" className="btn post-btn-submit"
                    disabled={isSubmitting || !formData.itemName || !formData.category || !formData.description || !formData.location}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="btn-spinner" /> Processing...
                      </>
                    ) : (
                      <>
                        <MdCheckCircle /> {editId ? 'Update Item' : 'Post Item'}
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default PostItem;
