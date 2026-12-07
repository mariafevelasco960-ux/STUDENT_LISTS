export default function Stats({ students, total }) {
  const count = students.length;
  const average = count
    ? (students.reduce((sum, s) => sum + s.grade, 0) / count).toFixed(1)
    : '–';
  const top = count
    ? students.reduce((a, b) => (b.grade > a.grade ? b : a)).name
    : '–';

  return (
    <div className="stats">
      <div>
        <strong>{count}</strong>
        <span>of {total} shown</span>
      </div>
      <div>
        <strong>{average}</strong>
        <span>average grade</span>
      </div>
      <div>
        <strong>{top}</strong>
        <span>top student</span>
      </div>
    </div>
  );
}