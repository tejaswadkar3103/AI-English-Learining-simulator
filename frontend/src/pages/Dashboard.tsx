export default function Dashboard() {
  const stats = [
    { label: 'Words Learned', value: '124', change: '+12' },
    { label: 'Conversations', value: '8', change: '+3' },
    { label: 'Grammar Score', value: '87%', change: '+5%' },
    { label: 'Streak (days)', value: '5', change: '+1' },
  ];

  const quickLinks = [
    { title: 'Start a Conversation', desc: 'Practice speaking with AI' },
    { title: 'Learn Vocabulary', desc: 'Review new English words' },
    { title: 'Grammar Practice', desc: 'Test your grammar skills' },
  ];

  return (
    <div className="page">
      <h1>Welcome to Your English Dashboard</h1>
      <p>Keep track of your learning progress and pick what to practice next.</p>

      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change">{s.change}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <h2>Quick Practice</h2>
        <div className="card-grid">
          {quickLinks.map((link) => (
            <div key={link.title} className="card">
              <h3>{link.title}</h3>
              <p>{link.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
