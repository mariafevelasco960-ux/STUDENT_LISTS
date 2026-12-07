export function validateStudent(data, students, editingId = null) {
  const errors = {};

  if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const email = data.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  } else if (students.some(s => s.email.toLowerCase() === email && s.id !== editingId)) {
    errors.email = 'This email is already in the list.';
  }

  if (!data.course) {
    errors.course = 'Please choose a course.';
  }

  const grade = Number(data.grade);
  if (data.grade === '' || !Number.isFinite(grade) || grade < 0 || grade > 100) {
    errors.grade = 'Grade must be a number from 0 to 100.';
  }

  return errors;
}