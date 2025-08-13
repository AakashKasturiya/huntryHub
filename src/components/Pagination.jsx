// components/Pagination.js
import React from 'react';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null; // Hide pagination for 1 or fewer pages

  const createPageNumbers = () => {
    let pages = [];
    // Simple logic for ellipsis and neighbors
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, '...', totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
      }
    }
    return pages;
  };

  return (
    <div className="flex justify-center mt-10">
      <nav className="flex items-center gap-1">
        <button
          disabled={currentPage === 1}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
          onClick={() => onPageChange(currentPage - 1)}
        >
          <i className="ri-arrow-left-s-line"></i>
        </button>
        {createPageNumbers().map((page, idx) =>
          page === '...' ? (
            <span key={idx} className="w-10 h-10 flex items-center justify-center text-gray-600">
              ...
            </span>
          ) : (
            <button
              key={page}
              className={`w-10 h-10 flex items-center justify-center rounded-full ${
                page === currentPage
                  ? 'bg-primary text-white'
                  : 'border border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
              onClick={() => onPageChange(page)}
              disabled={page === currentPage}
            >
              {page}
            </button>
          )
        )}
        <button
          disabled={currentPage === totalPages}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
          onClick={() => onPageChange(currentPage + 1)}
        >
          <i className="ri-arrow-right-s-line"></i>
        </button>
      </nav>
    </div>
  );
}
