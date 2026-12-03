import { useState } from 'react';

const observations = [
  { time: 0, label: '00:00', text: 'Bob is placed near a T-shaped line marking.' },
  { time: 8, label: '00:08', text: 'Straight lines, a junction and green markers are visible.' },
  { time: 20, label: '00:20', text: 'The camera follows Bob past a stepped line section.' },
  { time: 30, label: '00:30', text: 'Cardboard shapes sit beside the line.' },
  { time: 36, label: '00:36', text: 'Curved line sections and another green marking are visible.' },
  { time: 46, label: '00:46', text: 'A bottle is visible near a straight line section.' },
  { time: 60, label: '01:00', text: 'Bob travels on an elevated section with a black line.' },
  { time: 74, label: '01:14', text: 'Bob reaches a sloped section with transverse markings.' },
  { time: 82, label: '01:22', text: 'Red tape appears near the line as the footage ends.' },
];

export default function CourseFootage() {
  const [message, setMessage] = useState('');
  const showFrame = ({ time, label }) => {
    const video = document.querySelector('#track-testing-video video');
    if (!video) {
      setMessage('The track video is unavailable.');
      return;
    }
    video.pause();
    video.currentTime = time;
    video.scrollIntoView({ block: 'center', behavior: 'instant' });
    video.focus({ preventScroll: true });
    setMessage(`Track video set to ${label}.`);
  };
  return (
    <section className="course-footage" aria-labelledby="course-footage-title">
      <h2 className="sub-title mono" id="course-footage-title">Reading the course footage</h2>
      <p>The video shows a black line on a light surface. These observations follow the footage, not a verified course route. Select a time to inspect the original video below.</p>
      <p>The course rendering above provides a wider view, but the moving camera does not show the entire course at once. Some connections, start and finish, checkpoints and obscured features remain unconfirmed.</p>
      <ol className="footage-list">
        {observations.map((observation) => (
          <li key={observation.time}>
            <button type="button" onClick={() => showFrame(observation)} aria-label={`Show video at ${observation.label}: ${observation.text}`}>{observation.label}</button>
            <span>{observation.text}</span>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="demo-note">{message}</p>
    </section>
  );
}
