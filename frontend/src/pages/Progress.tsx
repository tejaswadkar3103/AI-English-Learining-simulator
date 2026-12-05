export default function Progress() {
  const recent = [
    { activity: 'Vocabulary', date: 'Today', xp: '+50 XP' },
    { activity: 'Grammar Quiz', date: 'Yesterday', xp: '+30 XP' },
    { activity: 'Conversation', date: '2 days ago', xp: '+40 XP' },
    { activity: 'Vocabulary', date: '3 days ago', xp: '+20 XP' },
  ];

  return (
    <div className="page">
      <h1>Your Progress</h1>
      <p>Here is a summary of your learning activity so far.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">5</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">140</div>
          <div className="stat-label">Total XP</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">12</div>
          <div className="stat-label">Lessons Done</div>
        </div>
      </div>

      <div className="section">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {recent.map((item, i) => (
            <div key={i} className="activity-item">
              <div className="activity-info">
                <div className="activity-title">{item.activity}</div>
                <div className="activity-date">{item.date}</div>
              </div>
              <div className="activity-xp">{item.xp}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
