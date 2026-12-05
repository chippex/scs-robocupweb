import { useState } from 'react';
import { greenCases, greenChooserCases } from '../content';
import { GreenChooserScene } from './GreenChooser';
import CountUp from './CountUp';

const statements = [
  { statement: 'If Bob misses the line, the run restarts from the last checkpoint', answer: true, explanation: 'If Bob misses the line, the run restarts from the last checkpoint.' },
  { statement: 'Green markers are 25 mm squares', answer: true, explanation: 'Green markers are 25 mm squares.' },
  { statement: 'A gap in the line can be up to 20 cm', answer: true, explanation: 'A gap in the line can be up to 20 cm.' },
  { statement: 'The course is built from 30 cm tiles', answer: true, explanation: 'The course is built from 30 cm tiles.' },
  { statement: 'The robot must be fully autonomous', answer: true, explanation: 'The robot must be fully autonomous.' },
  { statement: 'Calibration before a run is allowed', answer: true, explanation: 'Calibration before a run is allowed.' },
  { statement: 'Bob is rescuing victims this season', answer: false, explanation: 'The team is not attempting victim rescue this season.' },
  { statement: 'Teams may give the robot a map of the course in advance', answer: false, explanation: 'Teams cannot give the robot information about the field in advance.' },
];

const cases = greenCases.map((greenCase) => {
  const scene = greenChooserCases.find(({ id }) => id === greenCase.id);
  const explanation = greenCase.id === 'diagonal'
    ? 'Green on the bottom-left and top-right diagonal means Bob turns left.'
    : greenCase.id === 'right'
      ? 'Green only on the right means Bob turns right.'
      : greenCase.id === 'left'
        ? 'Green only on the left means Bob goes straight.'
        : 'No green means Bob goes straight.';
  return { type: 'green', answer: greenCase.action, explanation, scene };
});

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

function createRounds() {
  return shuffle([
    ...cases,
    ...statements.map((item) => ({ type: 'true-false', ...item })),
  ]).slice(0, 5);
}

export default function GreenMarkerQuiz() {
  const [rounds, setRounds] = useState(createRounds);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [finished, setFinished] = useState(false);
  const question = rounds[index];

  const answer = (value) => {
    if (answered !== null) return;
    const isCorrect = value === question.answer;
    if (isCorrect) setScore((current) => current + 1);
    setAnswered(isCorrect);
  };

  const next = () => {
    if (index === rounds.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((current) => current + 1);
    setAnswered(null);
  };

  const playAgain = () => {
    setRounds(createRounds());
    setIndex(0);
    setScore(0);
    setAnswered(null);
    setFinished(false);
  };

  if (finished) {
    const ending = score === 5 ? 'Brilliant line reading!' : score >= 3 ? 'Nice work, team!' : 'Good practice for the next run!';
    return (
      <div className="quiz-game">
        <p aria-live="polite">You scored <CountUp value={score} /> out of 5. {ending}</p>
        <button type="button" className="btn" onClick={playAgain}>Play again</button>
      </div>
    );
  }

  return (
    <div className="quiz-game">
      <p className="mono">Round {index + 1} of 5</p>
      {question.type === 'green' ? (
        <>
          <p>What does Bob do here?</p>
          <GreenChooserScene choice={question.scene} showResult={false} />
          <div className="fun-actions" role="group" aria-label="Choose Bob's direction">
            {['Turn left', 'Go straight', 'Turn right'].map((choice) => (
              <button key={choice} type="button" className="btn" onClick={() => answer(choice)} disabled={answered !== null}>
                {choice}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p>{question.statement}</p>
          <div className="fun-actions" role="group" aria-label="Choose true or false">
            {[true, false].map((choice) => (
              <button key={String(choice)} type="button" className="btn" onClick={() => answer(choice)} disabled={answered !== null}>
                {choice ? 'True' : 'False'}
              </button>
            ))}
          </div>
        </>
      )}
      {answered !== null && (
        <div className="quiz-feedback" aria-live="polite">
          <p>{answered ? 'Correct: ' : 'Not quite: '}{question.explanation}</p>
          <button type="button" className="btn" onClick={next}>{index === rounds.length - 1 ? 'See score' : 'Next'}</button>
        </div>
      )}
    </div>
  );
}
