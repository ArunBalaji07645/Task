export default function Pagination({ page, totalPages, total, limit, onPageChange, onLimitChange }) {
  return (
    <div className="pagination">
      <span>Total: {total}</span>
      <select value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}>
        {[25, 50, 100, 200].map((n) => <option key={n} value={n}>{n} / page</option>)}
      </select>
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Prev</button>
      <span>Page {page} of {totalPages || 1}</span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
    </div>
  );
}
