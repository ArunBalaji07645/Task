import { useState, useEffect, useCallback, useRef } from 'react';
import UploadForm from './components/UploadForm';
import FilterBar from './components/FilterBar';
import LogsTable from './components/LogsTable';
import Pagination from './components/Pagination';
import { fetchLogs, fetchFilterOptions } from './api';

const DEFAULT_FILTERS = {
  role: '', severity: '', status: '', region: '', action: '', resourceType: '', dateFrom: '', dateTo: '',
};

export default function App() {
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');
  const [options, setOptions] = useState({});
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchLogs({ page, limit, sortBy, sortOrder, search, ...filters });
      setLogs(result.data);
      setPagination(result.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, sortBy, sortOrder, search, filters]);

  const refreshOptions = () => fetchFilterOptions().then(setOptions).catch(console.error);

  useEffect(() => { refreshOptions(); }, []);
  useEffect(() => { loadLogs(); }, [loadLogs]);

  const handleSearch = (value) => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPage(1);
      setSearch(value);
    }, 400);
  };

  const handleFilterChange = (newFilters) => {
    setPage(1);
    setFilters(newFilters);
  };

  const handleSort = (key, order) => {
    setSortBy(key);
    setSortOrder(order);
  };

  return (
    <div className="app">
      <h1>Security Audit Log Dashboard</h1>

      <UploadForm onUploadSuccess={() => { setPage(1); loadLogs(); refreshOptions(); }} />

      <FilterBar
        filters={filters}
        options={options}
        onChange={handleFilterChange}
        onSearch={handleSearch}
        search={search}
      />

      {loading ? <p>Loading...</p> : (
        <LogsTable logs={logs} sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
      )}

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        total={pagination.total}
        limit={limit}
        onPageChange={setPage}
        onLimitChange={(n) => { setLimit(n); setPage(1); }}
      />
    </div>
  );
}
