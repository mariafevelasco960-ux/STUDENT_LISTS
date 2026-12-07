import StudentRow from './StudentRow';

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'course', label: 'Course' },
  { key: 'grade', label: 'Grade' },
];

export default function StudentTable({ students, sort, onSort, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {COLUMNS.map(col => {
              const dirClass = sort.key === col.key ? (sort.dir === 1 ? 'asc' : 'desc') : '';
              return (
                <th
                  key={col.key}
                  className={`sortable ${dirClass}`}
                  onClick={() => onSort(col.key)}
                >
                  {col.label}
                </th>
              );
            })}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <StudentRow key={s.id} student={s} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}