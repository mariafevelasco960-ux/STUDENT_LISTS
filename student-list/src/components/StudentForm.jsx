import { useState } from 'react';
import { COURSES } from '../constants';
import { validateStudent } from '../utils/validate';

const EMPTY = { name: '', email: '', course: '', grade: '' };

function toValues(student) {
  if (!student) return EMPTY;
  return {
    name: student.name,
    email: student.email,
    course: student.course,
    grade: String(student.grade),
  };
}

export default function StudentForm({ students, editingStudent, onSave, onCancel }) {
  const [values, setValues] = useState(() => toValues(editingStudent));
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(editingStudent);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validateStudent(values, students, editingStudent?.id);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({
      name: values.name.trim(),
      email: values.email.trim(),
      course: values.course,
      grade: Number(values.grade),
    });
    setValues(EMPTY);
  }

  return (
    <section className="card">
      <h2>{isEditing ? 'Edit student' : 'Add student'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" value={values.name} onChange={handleChange} placeholder="Juan Dela Cruz" />
            <small className="error">{errors.name}</small>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="juan@school.edu" />
            <small className="error">{errors.email}</small>
          </div>

          <div className="field">
            <label htmlFor="course">Course</label>
            <select id="course" name="course" value={values.course} onChange={handleChange}>
              <option value="">Select course…</option>
              {COURSES.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <small className="error">{errors.course}</small>
          </div>

          <div className="field">
            <label htmlFor="grade">Grade (0–100)</label>
            <input id="grade" name="grade" type="number" min="0" max="100" value={values.grade} onChange={handleChange} placeholder="85" />
            <small className="error">{errors.grade}</small>
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn">
            {isEditing ? 'Save changes' : 'Add student'}
          </button>
          {isEditing && (
            <button type="button" className="btn secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}