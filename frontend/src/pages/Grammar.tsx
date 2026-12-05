import { useState } from 'react';

type Question = {
  id: number;
  sentence: string;
  options: string[];
  correct: string;
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    sentence: 'She ______ to music every day.',
    options: ['listen', 'listens', 'listened'],
    correct: 'listens',
  },
  {
    id: 2,
    sentence: 'They ______ playing football now.',
    options: ['are', 'is', 'am'],
    correct: 'are',
  },
  {
    id: 3,
    sentence: 'I ______ my homework yesterday.',
    options: ['do', 'did', 'done'],
    correct: 'did',
  },
  {
    id: 4,
    sentence: 'This is ______ book I have ever read.',
    options: ['good', 'better', 'best'],
    correct: 'best',
  },
  {
    id: 5,
    sentence: 'He ______ not like spicy food.',
    options: ['do', 'does', 'did'],
    correct: 'does',
  },
];

export default function Grammar() {
  const [score, setScore] = useState<number | null>(null);
  const [selected, setSelected] = useState<Record<number, string>>({});

  const handleSelect = (qId: number, answer: string) => {
    setSelected((prev) => ({ ...prev, [qId]: answer }));
  };

  const checkAnswers = () => {
    let correct = 0;
    QUESTIONS.forEach((q) => {
      if (selected[q.id] === q.correct) correct++;
    });
    setScore(correct);
  };

  const reset = () => {
    setScore(null);
    setSelected({});
  };

  return (
    <div className="page">
      <h1>Grammar Practice</h1>
      <p>Choose the correct word to complete each sentence.</p>

      {score !== null ? (
        <div className="result-card">
          <h2>Your Score: {score} / {QUESTIONS.length}</h2>
          <button className="btn-primary" onClick={reset}>
            Try Again
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {QUESTIONS.map((q) => (
            <div key={q.id} className="card grammar-card">
              <p className="grammar-q">Q{q.id}. {q.sentence}</p>
              {q.options.map((opt) => (
                <button
                  key={opt}
                  className={`grammar-option ${
                    selected[q.id] === opt ? 'selected' : ''
                  }`}
                  onClick={() => handleSelect(q.id, opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      {score === null && (
        <button className="btn-primary" style={{ marginTop: 20 }} onClick={checkAnswers}>
          Check Answers
        </button>
      )}
    </div>
  );
}
