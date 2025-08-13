// components/SkeletonLoader.js
import React from 'react';

export const SkeletonLoader = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden w-full max-w-xs sm:max-w-none mx-auto animate-pulse">
      {/* Image skeleton */}
      <div className="h-48 bg-gray-300 dark:bg-gray-700 rounded-t-lg"></div>

      {/* Content Skeleton - approx same padding & layout */}
      <div className="p-4 space-y-3">
        <div className="h-4 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div> {/* Title placeholder */}
        <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded"></div> {/* Text line */}
        <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded"></div> {/* Text line */}
      </div>
    </div>
  );
};
