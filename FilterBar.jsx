export default function FilterBar({ filters, options, onChange, onSearch, search }) {
  const handleSelect = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search actor, resource, IP, action..."
        defaultValue={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select value={filters.role} onChange={handleSelect('role')}>
        <option value="">All Roles</option>
        {options.roles?.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>

      <select value={filters.severity} onChange={handleSelect('severity')}>
        <option value="">All Severities</option>
        {options.severities?.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      <select value={filters.status} onChange={handleSelect('status')}>
        <option value="">All Statuses</option>
        {options.statuses?.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      <select value={filters.region} onChange={handleSelect('region')}>
        <option value="">All Regions</option>
        {options.regions?.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>

      <select value={filters.action} onChange={handleSelect('action')}>
        <option value="">All Actions</option>
        {options.actions?.map((a) => <option key={a} value={a}>{a}</option>)}
      </select>

      <select value={filters.resourceType} onChange={handleSelect('resourceType')}>
        <option value="">All Resource Types</option>
        {options.resourceTypes?.map((rt) => <option key={rt} value={rt}>{rt}</option>)}
      </select>

      <input type="date" value={filters.dateFrom} onChange={handleSelect('dateFrom')} />
      <input type="date" value={filters.dateTo} onChange={handleSelect('dateTo')} />
    </div>
  );
}
