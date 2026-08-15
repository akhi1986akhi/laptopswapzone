// components/laptops/Pagination.js
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="font-mono text-xs px-3 py-2.5 border border-[#232838] text-[#8992A9] hover:text-[#4C8DFF] hover:border-[#4C8DFF] disabled:opacity-30 disabled:hover:text-[#8992A9] disabled:hover:border-[#232838] transition-colors duration-200"
      >
        PREV
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className="font-mono text-xs w-10 h-10 border transition-colors duration-200"
          style={{
            borderColor: page === currentPage ? "#4C8DFF" : "#232838",
            color: page === currentPage ? "#4C8DFF" : "#8992A9",
          }}
        >
          {String(page).padStart(2, '0')}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="font-mono text-xs px-3 py-2.5 border border-[#232838] text-[#8992A9] hover:text-[#4C8DFF] hover:border-[#4C8DFF] disabled:opacity-30 disabled:hover:text-[#8992A9] disabled:hover:border-[#232838] transition-colors duration-200"
      >
        NEXT
      </button>
    </div>
  );
}