function toCsv(rows) {
  return rows
    .map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
    .join('\n');
}

export function exportCsv(students) {
  const rows = [
    ['Name', 'Email', 'Course', 'Grade'],
    ...students.map(s => [s.name, s.email, s.course, s.grade]),
  ];

  const blob = new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'students.csv';
  a.click();
  URL.revokeObjectURL(url);
}