import React, { useState, useEffect } from 'react';
import { MdSearch, MdFilterList } from 'react-icons/md';
import { itemCategories } from '../../utils/helpers';
import useDebounce from '../../hooks/useDebounce';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    onSearch({ search: debouncedSearchTerm, category, status });
  }, [debouncedSearchTerm, category, status, onSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ search: searchTerm, category, status });
  };

  return (
    <div className="search-bar-container glass-card">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <MdSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search items by name, location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filters-wrapper">
          <div className="filter-group">
            <MdFilterList className="filter-icon" />
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              className="filter-select"
            >
              <option value="">All Status</option>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
          </div>
          
          <div className="filter-group">
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {itemCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary search-btn">
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
