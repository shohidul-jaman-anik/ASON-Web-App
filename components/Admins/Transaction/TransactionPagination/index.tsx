// components/ui/Pagination.tsx
interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  }
  
  const TransactionPagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    return (
      <div className="flex justify-center items-center mt-6 gap-2">
        <button
          className="px-3 py-1 bg-gray-200 dark:bg-n-7 rounded hover:bg-gray-300 dark:hover:bg-n-2 dark:hover:text-n-7"
          // onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>
  
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`px-3 py-1 rounded ${
              currentPage === i + 1 ? "bg-black text-white" : "bg-n-7 text-n-2 hover:bg-gray-300 hover:text-n-7 dark:hover:bg-n-2 dark:hover:text-n-7"
            }`}
            // onClick={() => onPageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
  
        <button
          className="px-3 py-1 bg-gray-200 dark:bg-n-7 rounded hover:bg-gray-300 dark:hover:bg-n-2 dark:hover:text-n-7"
          // onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    );
  };
  
export default TransactionPagination;
  