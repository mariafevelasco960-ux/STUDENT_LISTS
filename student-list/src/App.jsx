import { useState } from 'react';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import Toolbar from './components/Toolbar';
import Stats from './components/Stats';
import StudentTable from './components/StudentTable';
import EmptyState from './components/EmptyState';
import useLocalStorage from './hooks/useLocalStorage';
import useTheme from './hooks/useTheme';
import { exportCsv } from './utils/exportCsv';
import { SAMPLE_STUDENTS, STORAGE_KEY } from './constants';

export default function App() {
  const [students, setStudents] = useLocalStorage(STORAGE_KEY, SAMPLE_STUDENTS);
  const [editingId, setEditingId] = useState(null);
  const [theme, toggleTheme] = useTheme();

  const editingStudent = students.find(s => s.id === editingId) || null;
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('');
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const q = search.trim().toLowerCase();

  const visible = students
    .filter(
      s =>
        (!q || [s.name, s.email, s.course].some(v => v.toLowerCase().includes(q))) &&
        (!course || s.course === course)
    )
    .sort((a, b) => {
      if (!sort.key) return 0;
      const x = a[sort.key];
      const y = b[sort.key];
      const result = typeof x === 'number' ? x - y : String(x).localeCompare(String(y));
      return result * sort.dir;
    });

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

  function handleSort(key) {
    setSort(s => (s.key === key ? { key, dir: -s.dir } : { key, dir: 1 }));
  }

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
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
          <Toolbar
            search={search}
            onSearch={setSearch}
            course={course}
            onCourse={setCourse}
            onExport={() => exportCsv(visible)}
          />
          <Stats students={visible} total={students.length} />
          <StudentTable
            students={visible}
            sort={sort}
            onSort={handleSort}
            onEdit={setEditingId}
            onDelete={handleDelete}
          />
          {visible.length === 0 && <EmptyState hasStudents={students.length > 0} />}
        </section>
      </main>
      <footer>Made with React &amp; Vite</footer>
    </>
  );
}