export default function Toolbar({ search, onSearch }) {
  return (
    <div className="toolbar">
      <input
        type="search"
        value={search}
        onChange={e => onSearch(e.target.value)}
        placeholder="Search name, email or course…"
      />
    </div>
  );
}