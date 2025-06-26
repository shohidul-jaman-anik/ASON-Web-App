// components/Pagination.tsx
import React from 'react';

const Pagination: React.FC = () => {
  return (
    <div className="px-6 py-4 bg-n-2 dark:bg-n-8 flex flex-col sm:flex-row items-center justify-between">
      <span className="text-sm text-gray-700 dark:text-n-2 my-4 sm:mb-0">
        Showing 1 to 4 of 50 Entries
      </span>
      <div className="flex space-x-2">
        <button className="bg-n-2 hover:bg-n-8 border text-n-7 hover:text-n-2 font-semibold py-2 px-4 rounded-l-lg transition-colors duration-200">
          Prev
        </button>
        <button className="bg-n-2 hover:bg-n-8 border text-n-7 dark:border hover:text-n-2 font-semibold py-2 px-4 rounded-r-lg transition-colors duration-200">
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;