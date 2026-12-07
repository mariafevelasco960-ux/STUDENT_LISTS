export default function EmptyState({ hasStudents }) {
  return (
    <p className="empty">
      {hasStudents
        ? 'No students match your search or filter.'
        : 'No students yet. Add your first student above! 👆'}
    </p>
  );
}