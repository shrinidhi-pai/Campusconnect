import React, { useState, useEffect, useCallback, useRef } from 'react';
import itemService from '../../services/itemService';
import ItemCard from '../../components/ItemCard/ItemCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Pagination from '../../components/Pagination/Pagination';
import Loader from '../../components/Loader/Loader';
import { motion, AnimatePresence } from 'framer-motion';
import './BrowseItems.css';

const BrowseItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
    sort: 'newest'
  });

  // Use a ref to track the current fetch call and avoid stale closures
  const fetchIdRef = useRef(0);

  const fetchItems = useCallback(async () => {
    const fetchId = ++fetchIdRef.current;
    try {
      setLoading(true);
      setError(null);
      const res = await itemService.getItems({
        page,
        limit: 12,
        ...filters
      });
      // Only update state if this is still the latest fetch
      if (fetchId === fetchIdRef.current) {
        setItems(res.items);
        setTotalPages(res.pages);
        setTotalItems(res.total);
      }
    } catch (err) {
      if (fetchId === fetchIdRef.current) {
        setError(err.response?.data?.message || 'Failed to fetch items');
      }
    } finally {
      if (fetchId === fetchIdRef.current) {
        setLoading(false);
      }
    }
  }, [page, filters]);

  useEffect(() => {
    fetchItems();
    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, [fetchItems]);

  const handleSearch = useCallback((newFilters) => {
    setFilters(prev => {
      // Only update if filters actually changed to avoid unnecessary renders
      const hasChanged = Object.keys(newFilters).some(key => prev[key] !== newFilters[key]);
      return hasChanged ? { ...prev, ...newFilters } : prev;
    });
    setPage(1); // Reset to first page on new search
  }, []);

  const handleSortChange = (e) => {
    setFilters(prev => ({ ...prev, sort: e.target.value }));
    setPage(1);
  };

  return (
    <div className="browse-page">
      <div className="container">
        <div className="page-header">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Browse Items
          </motion.h1>
          <p>Search and filter through all reported lost and found items on campus.</p>
        </div>

        <SearchBar onSearch={handleSearch} />

        <div className="results-header">
          <div className="results-count">
            Showing <strong>{items.length}</strong> of <strong>{totalItems}</strong> items
          </div>
          <div className="sort-control">
            <label>Sort by:</label>
            <select value={filters.sort} onChange={handleSortChange} className="form-control select-sm">
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loader-wrapper">
            <Loader />
          </div>
        ) : error ? (
          <div className="error-state glass-card">
            <p>{error}</p>
            <button className="btn btn-primary" onClick={fetchItems}>Try Again</button>
          </div>
        ) : items.length > 0 ? (
          <>
            <motion.div 
              className="items-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {items.map(item => (
                <ItemCard key={item._id} item={item} />
              ))}
            </motion.div>
            
            <Pagination 
              page={page} 
              pages={totalPages} 
              onPageChange={setPage} 
            />
          </>
        ) : (
          <div className="empty-state glass-card">
            <div className="empty-icon">🔍</div>
            <h3>No items found</h3>
            <p>Try adjusting your search filters or browse all items.</p>
            <button 
              className="btn btn-outline mt-4"
              onClick={() => handleSearch({ search: '', category: '', status: '' })}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseItems;
