export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, function (_, index) {
    return index + 1;
  });

  return (
    <nav className="flex flex-wrap items-center justify-center gap-2 border-t border-gray-100 py-6" aria-label="Pagination">
      <button
        type="button"
        onClick={function () { onPageChange(currentPage - 1); }}
        disabled={currentPage === 1}
        className="flex h-9 w-9 items-center justify-center rounded-md border font-bold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Previous page"
      >
        ‹
      </button>

      {pages.map(function (page) {
        return (
          <button
            key={page}
            type="button"
            onClick={function () { onPageChange(page); }}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-9 w-9 rounded-md border font-semibold shadow-sm transition ${
              currentPage === page
                ? "border-blue-800 bg-blue-800 text-white"
                : "border-gray-200 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={function () { onPageChange(currentPage + 1); }}
        disabled={currentPage === totalPages}
        className="flex h-9 w-9 items-center justify-center rounded-md border font-extrabold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  );
}