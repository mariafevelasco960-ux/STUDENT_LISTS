import { COURSES } from '../constants';

export default function Toolbar({ search, onSearch, course, onCourse }) {
  return (
    <div className="toolbar">
      <input
        type="search"
        value={search}
        onChange={e => onSearch(e.target.value)}
        placeholder="Search name, email or course…"
      />
      <select value={course} onChange={e => onCourse(e.target.value)}>
        <option value="">All courses</option>
        {COURSES.map(c => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}