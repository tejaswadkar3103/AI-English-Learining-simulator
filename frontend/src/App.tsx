import { useState } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import Conversation from './pages/Conversation';
import Vocabulary from './pages/Vocabulary';
import Grammar from './pages/Grammar';
import Progress from './pages/Progress';

type Page = 'dashboard' | 'conversation' | 'vocabulary' | 'grammar' | 'progress';

const PAGE_LABELS: Record<Page, string> = {
  dashboard: 'Dashboard',
  conversation: 'AI Conversation',
  vocabulary: 'Vocabulary',
  grammar: 'Grammar',
  progress: 'Progress',
};

function App() {
  const [page, setPage] = useState<Page>('dashboard');

  const navItems: Page[] = [
    'dashboard',
    'conversation',
    'vocabulary',
    'grammar',
    'progress',
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">AI English</div>
        <div className="nav-links">
          {navItems.map((p) => (
            <button
              key={p}
              className={page === p ? 'nav-link active' : 'nav-link'}
              onClick={() => setPage(p)}
            >
              {PAGE_LABELS[p]}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        {page === 'dashboard' && <Dashboard />}
        {page === 'conversation' && <Conversation />}
        {page === 'vocabulary' && <Vocabulary />}
        {page === 'grammar' && <Grammar />}
        {page === 'progress' && <Progress />}
      </main>
    </div>
  );
}

export default App;
