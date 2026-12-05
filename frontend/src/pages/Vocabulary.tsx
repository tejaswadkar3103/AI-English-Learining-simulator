
import { useEffect, useState } from 'react';

const words = [
  { word: 'Hesitate', pronunciation: 'हेझिटेट', meaning: 'To pause because you are unsure.', marathi: 'संकोच करणे', example: 'She hesitated before answering.' },
  { word: 'Grateful', pronunciation: 'ग्रेटफुल', meaning: 'Feeling or showing thanks.', marathi: 'कृतज्ञ', example: 'I am grateful for your help.' },
  { word: 'Essential', pronunciation: 'एसेंशियल', meaning: 'Very important or necessary.', marathi: 'आवश्यक', example: 'Water is essential for life.' },
  { word: 'Curious', pronunciation: 'क्युरियस', meaning: 'Eager to learn something.', marathi: 'जिज्ञासू', example: 'He is curious about science.' },
  { word: 'Brilliant', pronunciation: 'ब्रिलियंट', meaning: 'Very clever or excellent.', marathi: 'हुशार किंवा उत्कृष्ट', example: 'She had a brilliant idea.' },
  { word: 'Confident', pronunciation: 'कॉन्फिडंट', meaning: 'Feeling sure about yourself.', marathi: 'आत्मविश्वासू', example: 'She is confident.' },
  { word: 'Improve', pronunciation: 'इम्प्रूव्ह', meaning: 'To become better.', marathi: 'सुधारणा करणे', example: 'I want to improve my English.' },
  { word: 'Opportunity', pronunciation: 'ऑपरच्युनिटी', meaning: 'A chance to do something.', marathi: 'संधी', example: 'This is a good opportunity.' },
  { word: 'Determined', pronunciation: 'डिटरमिन्ड', meaning: 'Having a strong decision.', marathi: 'दृढनिश्चयी', example: 'He is determined to succeed.' },
  { word: 'Achieve', pronunciation: 'अचीव्ह', meaning: 'To successfully reach a goal.', marathi: 'साध्य करणे', example: 'You can achieve your goals.' },
];

type Mode = 'learning' | 'quiz';


function getRandomOptions(questionIndex: number) {
  const correctAnswer = words[questionIndex].marathi;

  const otherAnswers = words
    .filter((_, index) => index !== questionIndex)
    .map(item => item.marathi);

  const options = [
    correctAnswer,
    ...otherAnswers.slice(0, 3)
  ];

  // Randomize all four options
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }

  return options;
}


export default function Vocabulary() {
  const [mode, setMode] = useState<Mode>('learning');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [options, setOptions] = useState<string[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);

  const currentWord = words[currentIndex];
  const questionWord = words[questionIndex];

  useEffect(() => {
    if (mode !== 'quiz' || finished) return;

    const timer = setInterval(() => {
      setElapsedTime(previous => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, finished]);

  const formattedTime = `${Math.floor(elapsedTime / 60)
    .toString().padStart(2, '0')}:${(elapsedTime % 60)
      .toString().padStart(2, '0')}`;

  const progress = ((questionIndex + 1) / words.length) * 100;

  const startQuiz = () => {
    setQuestionIndex(0);
    setSelectedAnswer('');
    setScore(0);
    setAnswered(false);
    setFinished(false);
    setElapsedTime(0);
    setOptions(getRandomOptions(0));
    setMode('quiz');
  };

  const checkAnswer = () => {
    if (!selectedAnswer || answered) return;

    if (selectedAnswer === questionWord.marathi) {
      setScore(previous => previous + 1);
    }

    setAnswered(true);
  };

  const nextQuestion = () => {
    if (questionIndex === words.length - 1) {
      setFinished(true);
    } else {
      const nextIndex = questionIndex + 1;

      setQuestionIndex(nextIndex);
      setSelectedAnswer('');
      setAnswered(false);
      setOptions(getRandomOptions(nextIndex));
    }
  };

  const feedback = score >= 9
    ? 'Excellent work! Your vocabulary is strong.'
    : score >= 7
      ? 'Great job! Keep learning.'
      : score >= 5
        ? 'Good effort! More practice will help.'
        : 'Keep practising. You can improve!';

  return (
    <div className="page">
      <h1>Vocabulary Learning</h1>
      <p>Learn English words with Marathi meanings and pronunciation.</p>

      <div className="vocab-navigation">
        <button onClick={() => setMode('learning')}>Learn Words</button>
        <button onClick={startQuiz}>Start Vocabulary Quiz</button>
      </div>

      {mode === 'learning' && (
        <div className="card vocab-card">
          <p>Word {currentIndex + 1} of {words.length}</p>
          <h2 className="vocab-word">{currentWord.word}</h2>

          <h3>Pronunciation</h3>
          <p>{currentWord.pronunciation}</p>

          <h3>English Meaning</h3>
          <p>{currentWord.meaning}</p>

          <h3>Marathi Meaning</h3>
          <p>{currentWord.marathi}</p>

          <h3>Example Sentence</h3>
          <p><i>{currentWord.example}</i></p>

          <div className="vocab-navigation">
            <button onClick={() => setCurrentIndex((currentIndex - 1 + words.length) % words.length)}>
              Previous
            </button>
            <button onClick={() => setCurrentIndex((currentIndex + 1) % words.length)}>
              Next
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && !finished && (
        <div className="card vocab-card">
          <h2>Vocabulary Quiz</h2>

          <div className="quiz-info">
            <p>Question {questionIndex + 1} of {words.length}</p>
            <p>Time: {formattedTime}</p>
          </div>

          <div className="quiz-progress">
            <div
              className="quiz-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>{Math.round(progress)}% Completed</p>

          <h3>What is the Marathi meaning of:</h3>
          <h2>{questionWord.word}</h2>

          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => !answered && setSelectedAnswer(option)}
              disabled={answered}
              className={selectedAnswer === option ? 'active' : ''}
              style={{ display: 'block', margin: '10px 0', width: '100%' }}
            >
              {option}
            </button>
          ))}

          {!answered ? (
            <button onClick={checkAnswer} disabled={!selectedAnswer}>
              Check Answer
            </button>
          ) : (
            <>
              <p>
                {selectedAnswer === questionWord.marathi
                  ? 'Correct! Well done!'
                  : `Not quite. Correct answer: ${questionWord.marathi}`}
              </p>

              <button onClick={nextQuestion}>
                {questionIndex === words.length - 1 ? 'See Final Score' : 'Next Question'}
              </button>
            </>
          )}
        </div>
      )}

      {mode === 'quiz' && finished && (
        <div className="card vocab-card">
          <h2>Quiz Completed!</h2>
          <h3>Your Score: {score} / {words.length}</h3>
          <h3>Time Taken: {formattedTime}</h3>
          <p>{feedback}</p>

          <button onClick={startQuiz}>Try Again</button>
          <button onClick={() => setMode('learning')}>Back to Learning</button>
        </div>
      )}
    </div>
  );
}
