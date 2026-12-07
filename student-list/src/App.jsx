import { useState } from 'react';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import Toolbar from './components/Toolbar';
import StudentTable from './components/StudentTable';
import useLocalStorage from './hooks/useLocalStorage';
import { SAMPLE_STUDENTS, STORAGE_KEY } from './constants';

export default function App() {
  const [students, setStudents] = useLocalStorage(STORAGE_KEY, SAMPLE_STUDENTS);
  const [editingId, setEditingId] = useState(null);

  const editingStudent = students.find(s => s.id === editingId) || null;
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('');
  const q = search.trim().toLowerCase();

  const visible = students.filter(
    s =>
      (!q || [s.name, s.email, s.course].some(v => v.toLowerCase().includes(q))) &&
      (!course || s.course === course)
  );

  function handleSave(data) {
    if (editingId) {
      setStudents(list => list.map(s => (s.id === editingId ? { ...s, ...data } : s)));
      setEditingId(null);
    } else {
      setStudents(list => [...list, { id: crypto.randomUUID(), ...data }]);
    }
  }

  function handleDelete(id) {
    const s = students.find(x => x.id === id);
    if (s && window.confirm(`Delete ${s.name}?`)) {
      setStudents(list => list.filter(x => x.id !== id));
      if (editingId === id) setEditingId(null);
    }
  }

  return (
    <>
      <Header />
      <main className="container">
        <StudentForm
          key={editingId ?? 'new'}
          students={students}
          editingStudent={editingStudent}
          onSave={handleSave}
          onCancel={() => setEditingId(null)}
        />
        <section className="card">
          <h2>Students</h2>
          <Toolbar search={search} onSearch={setSearch} course={course} onCourse={setCourse} />
          <StudentTable students={visible} onEdit={setEditingId} onDelete={handleDelete} />
        </section>
      </main>
      <footer>Made with React &amp; Vite</footer>
    </>
  );
}