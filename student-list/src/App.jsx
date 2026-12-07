import Header from './components/Header';
import StudentTable from './components/StudentTable';
import { SAMPLE_STUDENTS } from './constants';

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <section className="card">
          <h2>Students</h2>
          <StudentTable students={SAMPLE_STUDENTS} />
        </section>
      </main>
      <footer>Made with React &amp; Vite</footer>
    </>
  );
}