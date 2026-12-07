export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <h1>🎓 Student List</h1>
      <button
        type="button"
        className="btn secondary"
        onClick={onToggleTheme}
        aria-label="Toggle dark mode"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  );
}