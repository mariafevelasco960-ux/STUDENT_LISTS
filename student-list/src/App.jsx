import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import useLocalStorage from './hooks/useLocalStorage';
import { SAMPLE_STUDENTS, STORAGE_KEY } from './constants';

export default function App() {
  const [students, setStudents] = useLocalStorage(STORAGE_KEY, SAMPLE_STUDENTS);

  function handleSave(data) {
    setStudents(list => [...list, { id: crypto.randomUUID(), ...data }]);
  }

  function handleDelete(id) {
  const s = students.find(x => x.id === id);
  if (s && window.confirm(`Delete ${s.name}?`)) {
    setStudents(list => list.filter(x => x.id !== id));
  }
}

  return (
    <>
      <Header />
      <main className="container">
        <StudentForm students={students} onSave={handleSave} />
        <section className="card">
          <h2>Students</h2>
          <StudentTable students={students} onDelete={handleDelete} />
        </section>
      </main>
      <footer>Made with React &amp; Vite</footer>
    </>
  );
}