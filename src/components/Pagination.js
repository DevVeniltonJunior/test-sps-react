import React from 'react';

function Pagination({ pagination, onPageChange, onRowsPerPageChange, maxPageButtons = 7 }) {
  if (!pagination) return null;

  const { totalRows = 0, totalPages = 1, currentPage = 1, rowsPerPage = 10 } = pagination;

  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  const handleGo = (p) => {
    if (p !== currentPage && p >= 1 && p <= totalPages) onPageChange(p);
  };

  const handleRowsPerPage = (e) => {
    const v = Number(e.target.value);
    if (onRowsPerPageChange) onRowsPerPageChange(v);
  };

  // build page window
  const pages = [];
  const half = Math.floor(maxPageButtons / 2);
  let start = Math.max(1, currentPage - half);
  let end = Math.min(totalPages, start + maxPageButtons - 1);
  if (end - start + 1 < maxPageButtons) {
    start = Math.max(1, end - maxPageButtons + 1);
  }
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div style={container}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div>
          Mostrando {Math.min(rowsPerPage, totalRows)} de {totalRows}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <label style={{ fontSize: 12 }}>Linhas:</label>
          <select value={rowsPerPage} onChange={handleRowsPerPage}>
            {[5, 10, 20, 50, 100].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button onClick={handlePrevious} disabled={currentPage <= 1} style={buttonStyle}>
          ◀
        </button>

        {start > 1 && (
          <>
            <button onClick={() => handleGo(1)} style={buttonStyle}>1</button>
            {start > 2 && <span style={dots}>…</span>}
          </>
        )}

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => handleGo(p)}
            style={p === currentPage ? activeButtonStyle : buttonStyle}
          >
            {p}
          </button>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span style={dots}>…</span>}
            <button onClick={() => handleGo(totalPages)} style={buttonStyle}>{totalPages}</button>
          </>
        )}

        <button onClick={handleNext} disabled={currentPage >= totalPages} style={buttonStyle}>
          ▶
        </button>
      </div>
    </div>
  );
}

const container = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 0',
  gap: 12,
  flexWrap: 'wrap'
};

const buttonStyle = {
  padding: '6px 10px',
  border: '1px solid #ddd',
  background: '#fff',
  cursor: 'pointer',
};

const activeButtonStyle = {
  ...buttonStyle,
  background: '#007bff',
  color: '#fff',
  borderColor: '#007bff',
};

const dots = { padding: '0 6px' };

export default Pagination;
