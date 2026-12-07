function gradeClass(g) {
  return g >= 75 ? 'good' : g >= 50 ? 'mid' : 'low';
}

export default function StudentRow({ student, onEdit = () => {}, onDelete = () => {} }) {
  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.email}</td>
      <td>{student.course}</td>
      <td>
        <span className={`grade ${gradeClass(student.grade)}`}>{student.grade}</span>
      </td>
      <td>
        <button className="btn small" onClick={() => onEdit(student.id)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(student.id)}>Delete</button>
      </td>
    </tr>
  );
}