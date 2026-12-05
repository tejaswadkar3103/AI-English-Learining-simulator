import { useState } from 'react';

type Message = { text: string; sender: 'user' | 'ai' };

const API_BASE_URL = 'http://localhost:8000';

const AI_INTRO =
  "Hello! I'm your AI English practice partner. Feel free to type anything and we can chat. I'll help you with corrections and suggestions along the way.";

export default function Conversation() {
  const [messages, setMessages] = useState<Message[]>([
    { text: AI_INTRO, sender: 'ai' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      if (!response.ok) {
        throw new Error(`Server error (${response.status})`);
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { text: data.reply, sender: 'ai' }]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not connect to the AI backend. Is the server running on http://localhost:8000?',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="page">
      <h1>AI Conversation Practice</h1>
      <p>Type a message below to practice your English. I'll reply with corrections and suggestions.</p>

      {error && (
        <div className="error-banner">{error}</div>
      )}

      <div className="chat-container">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message ${msg.sender === 'user' ? 'user' : 'ai'}`}
          >
            {msg.sender === 'ai' ? '🤖 AI: ' : '👤 You: '}
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="message ai">🤖 AI: typing…</div>
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message here..."
          disabled={loading}
        />
        <button className="btn-send" onClick={sendMessage} disabled={loading}>
          {loading ? 'Sending…' : 'Send'}
        </button>
      </div>
    </div>
  );
}
