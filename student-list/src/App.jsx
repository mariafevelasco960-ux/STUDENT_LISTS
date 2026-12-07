import Header from './components/Header';
import StudentTable from './components/StudentTable';
import useLocalStorage from './hooks/useLocalStorage';
import { SAMPLE_STUDENTS, STORAGE_KEY } from './constants';

export default function App() {
  const [students] = useLocalStorage(STORAGE_KEY, SAMPLE_STUDENTS);

  return (
    <>
      <Header />
      <main className="container">
        <section className="card">
          <h2>Students</h2>
          <StudentTable students={students} />
        </section>
      </main>
      <footer>Made with React &amp; Vite</footer>
    </>
  );
}