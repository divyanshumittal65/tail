export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  return (
    <div className="flex justify-center items-center gap-4 mt-8">
      <button
        disabled={currentPage === 1}
        onClick={() =>
          setCurrentPage((prev) => prev - 1)
        }
        className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-teal-400/40 hover:cursor-pointer"
      >
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() =>
          setCurrentPage((prev) => prev + 1)
        }
        className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-teal-400/40 hover:cursor-pointer"
      >
        Next
      </button>
    </div>
  );
}