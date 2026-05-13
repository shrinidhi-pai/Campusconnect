import React from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import './Pagination.css';

const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  // Generate page numbers
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    
    if (pages <= maxPagesToShow) {
      for (let i = 1; i <= pages; i++) {
        pageNumbers.push(i);
      }
    } else {
      let startPage = Math.max(1, page - 2);
      let endPage = Math.min(pages, startPage + maxPagesToShow - 1);
      
      if (endPage - startPage < maxPagesToShow - 1) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }
      
      if (startPage > 1) {
        pageNumbers.push(1);
        if (startPage > 2) pageNumbers.push('...');
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
      
      if (endPage < pages) {
        if (endPage < pages - 1) pageNumbers.push('...');
        pageNumbers.push(pages);
      }
    }
    
    return pageNumbers;
  };

  return (
    <div className="pagination-container">
      <button 
        className="page-btn nav-btn" 
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        <MdChevronLeft />
      </button>
      
      <div className="page-numbers">
        {getPageNumbers().map((num, idx) => (
          <button
            key={idx}
            className={`page-btn ${num === page ? 'active' : ''} ${num === '...' ? 'dots' : ''}`}
            onClick={() => num !== '...' && onPageChange(num)}
            disabled={num === '...'}
          >
            {num}
          </button>
        ))}
      </div>
      
      <button 
        className="page-btn nav-btn" 
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
      >
        <MdChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
