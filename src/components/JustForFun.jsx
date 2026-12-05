import FunFact from './FunFact';
import GreenMarkerQuiz from './GreenMarkerQuiz';
import StayOnLineGame from './StayOnLineGame';

export default function JustForFun() {
  return (
    <section className="just-for-fun" id="just-for-fun" aria-labelledby="just-for-fun-title">
      <h2 className="sub-title mono" id="just-for-fun-title">Just for fun</h2>
      <section className="fun-block card" aria-labelledby="green-marker-quiz-title">
        <h3 id="green-marker-quiz-title">Green-marker quiz</h3>
        <GreenMarkerQuiz />
      </section>
      <section className="fun-block card" aria-labelledby="stay-on-line-title">
        <h3 id="stay-on-line-title">Stay on the line</h3>
        <StayOnLineGame />
      </section>
      <section className="fun-block card" aria-labelledby="fun-fact-title">
        <h3 id="fun-fact-title">A fun fact</h3>
        <FunFact />
      </section>
    </section>
  );
}
