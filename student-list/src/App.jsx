import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import useLocalStorage from './hooks/useLocalStorage';
import { SAMPLE_STUDENTS, STORAGE_KEY } from './constants';

export default function App() {
  const [students] = useLocalStorage(STORAGE_KEY, SAMPLE_STUDENTS);

  function handleSave(data) {
    console.log('Save student', data); // replaced in commit 9
  }

  return (
    <>
      <Header />
      <main className="container">
        <StudentForm onSave={handleSave} />
        <section className="card">
          <h2>Students</h2>
          <StudentTable students={students} />
        </section>
      </main>
      <footer>Made with React &amp; Vite</footer>
    </>
  );
}