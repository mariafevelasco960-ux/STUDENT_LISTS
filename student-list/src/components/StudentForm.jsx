import { useState } from 'react';
import { COURSES } from '../constants';

const EMPTY = { name: '', email: '', course: '', grade: '' };

export default function StudentForm({ onSave }) {
  const [values, setValues] = useState(EMPTY);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ ...values, grade: Number(values.grade) });
    setValues(EMPTY);
  }

  return (
    <section className="card">
      <h2>Add student</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" value={values.name} onChange={handleChange} placeholder="Juan Dela Cruz" />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={values.email} onChange={handleChange} placeholder="juan@school.edu" />
          </div>

          <div className="field">
            <label htmlFor="course">Course</label>
            <select id="course" name="course" value={values.course} onChange={handleChange}>
              <option value="">Select course…</option>
              {COURSES.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="grade">Grade (0–100)</label>
            <input id="grade" name="grade" type="number" min="0" max="100" value={values.grade} onChange={handleChange} placeholder="85" />
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn">Add student</button>
        </div>
      </form>
    </section>
  );
}