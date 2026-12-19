import { formatNationalsDates, nationalsAvailable } from './nationals.js';

export const LAB_ENABLED = false;
export const THEME_DEFAULT = 'original';
export const SHOW_THEME_SWITCH = true;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'robot', label: 'Robot' },
  { id: 'progress', label: 'Progress' },
  { id: 'nationals', label: 'Nationals' },
  { id: 'faq', label: 'FAQ' },
  { id: 'about', label: 'About' },
];

export const overviewFacts = [
  { label: 'Competition', value: 'RoboCupJunior Rescue Line' },
  { label: 'Platform', value: 'LEGO SPIKE Prime' },
  { label: 'Approach', value: 'Colour sensors and motor control' },
  { label: 'Progress', value: 'Notes from our robot project' },
];

// TODO(team): confirm where C++ and Python are used, and add anything else the team used
export const techStack = [
  { name: 'JavaScript', category: 'Language', symbol: 'JS' },
  { name: 'HTML', category: 'Language', symbol: '</>' },
  { name: 'CSS', category: 'Language', symbol: '{ }' },
  { name: 'C++', category: 'Language', symbol: 'C++' },
  { name: 'Python', category: 'Language', symbol: 'Py' },
  { name: 'LEGO SPIKE block coding', category: 'Robot programming', symbol: 'blocks' },
  { name: 'React', category: 'Library', symbol: 'Re' },
  { name: 'Vite', category: 'Build tool', symbol: 'Vi' },
  { name: 'anime.js', category: 'Animation library', symbol: 'an' },
  { name: 'Cloudflare Workers', category: 'Hosting', symbol: 'CF' },
  { name: 'GitHub', category: 'Code hosting', symbol: 'GH' },
  { name: 'Motion', category: 'Animation library', symbol: 'Mo' },
];

export const pipelineStages = [
  { id: 'sensors', label: 'Sensors', note: 'Read the line' },
  { id: 'processing', label: 'Processing', note: 'Decide' },
  { id: 'motors', label: 'Motor control', note: 'Set speeds' },
  { id: 'movement', label: 'Movement', note: 'Drive' },
];

export const robotFocus = [
  {
    id: 'line',
    title: 'How Bob follows the line',
    text: 'Bob’s colour sensors sit on the bottom of the robot. If Bob misses the line, we restart from the last checkpoint. We have made changes so Bob does not lose the line.',
    // TODO(team): list the specific measures that stop Bob losing the line
    points: ['Colour sensors on the bottom of the robot', 'Restart from the last checkpoint if Bob misses the line', 'Changes made so Bob does not lose the line'],
  },
  {
    id: 'control',
    title: 'How Bob drives',
    text: 'We are working out how sensor readings should affect the left and right motors. We have not added details of the control program yet.',
    points: ['How the program reads sensors', 'How Bob chooses a direction', 'How the motors respond'],
  },
  {
    id: 'decisions',
    title: 'The course',
    text: 'Rescue Line robots must be fully autonomous: teams cannot provide a pre-mapped field, but calibration before a run is allowed. We are not attempting victim rescue this season.',
    points: [
      'The course uses 30 cm tiles and a black line 1–2 cm wide, with gaps up to 20 cm.',
      'Course features include speed bumps, debris, obstacles, intersections, dead ends, ramps, seesaws and an evacuation zone.',
      'Green intersection markers are 25 mm × 25 mm squares.',
      'After a lack of progress, the robot is put back on a checkpoint tile; the start tile is also a checkpoint.',
      'Lack of progress includes losing the line without regaining it by the next tile, reaching a line out of sequence, or the captain declaring it. After three failed attempts to reach a checkpoint, the robot may proceed to the next one.',
    ],
  },
];

// TODO(team): Add the motor, wheel, size, and mass details when confirmed.
export const specRows = [
  { label: 'Robot', value: 'Bob the Build', status: 'confirmed' },
  { label: 'Platform', value: 'LEGO SPIKE Prime', status: 'confirmed' },
  { label: 'Competition', value: 'RoboCupJunior Rescue Line', status: 'confirmed' },
  { label: 'Sensing', value: 'Colour sensors on the bottom of the robot', status: 'confirmed' },
  { label: 'Drive motors', value: 'We have not recorded the motor details yet.', status: 'needed' },
  { label: 'Wheels', value: 'We have not recorded the wheel details yet.', status: 'needed' },
  { label: 'Dimensions & mass', value: 'We have not recorded Bob’s size or mass yet.', status: 'needed' },
];

export const greenCases = [
  { id: 'none', label: 'No green marker', action: 'Go straight' },
  { id: 'left', label: 'Green only on the left', action: 'Go straight' },
  { id: 'right', label: 'Green only on the right', action: 'Turn right' },
  { id: 'diagonal', label: 'Green on the diagonal (bottom-left and top-right)', action: 'Turn left' },
];

export const greenChooserCases = [
  { id: 'left', label: 'Green only on the left', result: 'Bob goes straight', path: 'M100 178V20' },
  { id: 'right', label: 'Green only on the right', result: 'Bob turns right', path: 'M100 178V70H175' },
  { id: 'diagonal', label: 'Green on the diagonal', result: 'Bob turns left', path: 'M100 178V70H25' },
  { id: 'none', label: 'No green marker', result: 'Bob goes straight', path: 'M100 178V20' },
];

// TODO(team): say how Bob handles each of these
export const courseFeatures = [
  { label: 'Gaps', text: 'The black line can have gaps up to 20 cm.' },
  { label: 'Speed bumps', text: 'The course can contain speed bumps.' },
  { label: 'Obstacles', text: 'The course can contain obstacles and debris.' },
  { label: 'Intersections and dead ends', text: 'The course can include intersections and dead ends. Green squares mark intersections.' },
  { label: 'Ramps', text: 'The course can include ramps.' },
  { label: 'Seesaws', text: 'The course can include seesaws.' },
  { label: 'Evacuation zone', text: 'The course includes an evacuation zone. We are not attempting victim rescue this season.' },
];

// TODO(team): Confirm what Bob does with green on the other diagonal (top-left and bottom-right).
export const logEntries = [
  { phase: '01', date: 'Early Preparation', title: 'Our team and the challenge', text: 'We have assigned team roles and are planning Bob for RoboCupJunior Rescue Line.', status: 'pending' },
  { phase: '02', date: 'Design Phase', title: 'Planning Bob', text: 'We are planning the LEGO SPIKE Prime build, including where the colour sensors should sit.', status: 'pending' },
  { phase: '03', date: 'Programming Phase', title: 'Reading the line', text: 'We are working on line-following logic and Bob’s response to green markers.', status: 'pending' },
  { phase: '04', date: 'Test Phase', title: 'Checking reliability', text: 'We need to test line tracking, debug problems and prepare Bob for RoboCupJunior. We have not logged test measurements here yet.', status: 'pending' },
];

export const testingRows = [
  { test: 'Line following', measure: 'Whether Bob stays on the line over repeated runs', data: 'We have not logged repeated runs yet.' },
  { test: 'Course time', measure: 'Time Bob takes to follow a course', data: 'We have not logged timed runs yet.' },
  { test: 'Intersections', measure: 'Whether Bob takes the intended turn', data: 'We have not logged intersection tests yet.' },
  { test: 'Colour sensing', measure: 'Readings from black and white surfaces', data: 'We have not logged sensor readings yet.' },
];

export const journalEntries = [
  { tag: 'Early Preparation', title: 'Our team and roles', text: 'We have divided the work across the team: Malhar is our roboticist, Shubhangi designs graphics, and Ritu and Adit code. We are preparing Bob for RoboCupJunior Rescue Line. We use LEGO SPIKE Prime for the robot.' },
  // TODO(team): Record the chassis and wheel details.
  { tag: 'Design Phase', title: 'Planning Bob’s robot', text: 'We are planning a LEGO SPIKE Prime robot for Rescue Line. We have placed Bob’s colour sensors on the bottom of the robot. We still need to record details such as the chassis layout and wheels.' },
  { tag: 'Programming Phase', title: 'Working on line following', text: 'We are developing the logic for reading the line, choosing how to steer and controlling the motors. We are also working on Bob’s response to green markers. We want the code to be clear enough to debug as we test.' },
  { tag: 'Sensor Exploration', title: 'Trying colour detection', text: 'We use colour sensors on the bottom of Bob to follow the black line. We check readings during testing because surface and lighting can affect them. We can calibrate the robot before a run.' },
  // TODO(team): Add recorded test observations and measurements.
  { tag: 'Test Phase', title: 'Checking Bob’s reliability', text: 'We have a track testing video of Bob. We have made changes so Bob does not lose the line; if Bob misses it, we restart from the last checkpoint. We have not added test measurements here yet.' },
  { tag: 'Competition Preparation', title: 'Getting ready for RoboCupJunior', text: 'We are reviewing the Rescue Line task and preparing Bob for the event. We know the robot must be autonomous and cannot be given a pre-mapped field. We have not confirmed the competition day.' },
];

// TODO(team): Confirm the competition day.
export const eventFacts = [
  { label: 'Event', value: 'RoboCupJunior' },
  { label: 'Date', value: 'Not confirmed' },
];

// Fields: eventName, startDate and endDate (YYYY-MM-DD), cityVenue, category,
// qualification, result, officialUrl, teamNote, photos and video.
// For photos use { src, alt, width, height, reviewed: true } after verifying
// the image contains no identifiable people, stripping metadata and optimising it.
// video is a public-root path; photos use public-root paths in src.
// TODO(team): update llms.txt if the nationals facts change
export const nationals = {
  eventName: 'RoboCupJunior Rescue Line, National Level',
  startDate: '2027-01-10',
  endDate: '2027-01-10',
  cityVenue: 'Bangalore',
  category: 'Rescue Line (RoboCupJunior)',
  qualification: '',
  result: '',
  officialUrl: '',
  teamNote: '',
  photos: [],
  video: '',
};

// Fields: summary, grabberDescription, specs ({ label, value }),
// photos and blueprint ({ src, alt, width, height, reviewed }), video,
// buildLog ({ date, title, text }).
export const nationalsRobot = {
  summary: '',
  grabberDescription: '',
  specs: [],
  photos: [],
  blueprint: null,
  video: '',
  buildLog: [],
};

// TODO(team): Add more project photos when the team has images to share.
export const galleryItems = [
  { id: 'chassis-front', title: 'Chassis, front view', tag: 'Hardware', from: 'left', span: 'g-narrow', src: '/photos/robot-chassis-1.jpg', alt: 'A small wheeled robot faces the camera on a tabletop.', width: 1600, height: 1200, position: '50% 50%', note: 'Bob faces the camera on a tabletop.' },
  { id: 'sensors', title: 'Sensor mounting', tag: 'Electronics', from: 'down', span: 'g-narrow', src: '/photos/robot-sensors.jpg', alt: 'A white rectangular unit with two circular openings is mounted above black LEGO pieces.', width: 1600, height: 1200, note: 'A close view of the white unit and black LEGO pieces.' },
  { id: 'code', title: 'Code screenshot', tag: 'Software', from: 'up', span: 'g-narrow', src: '/photos/code-screenshot.png', alt: 'A block-based programming workspace with a coloured palette at the left and coloured blocks on the canvas.', width: 1600, height: 826, fit: 'contain', note: 'A block-based programming workspace.' },
  { id: 'track-testing', title: 'Track testing', tag: 'Progress', video: '/videos/track-testing.mp4#t=0.1', note: 'A track testing run of Bob the Build.' },
];

export const robotBlueprint = {
  id: 'robot-blueprint',
  title: 'Bob the Build robot blueprint',
  tag: 'Blueprint',
  src: '/blueprint/bob-robot-blueprint.jpg',
  alt: 'A blueprint sheet with front, side and top drawings of Bob, a parts list and sensor-detail diagrams.',
  width: 1262,
  height: 903,
  fit: 'contain',
  note: 'The sheet shows front, side and top views, a parts list, colour-sensor detail and ultrasonic-sensor detail.',
};

// TODO(team): add other questions people actually ask us
export const faqItems = [
  { question: 'What is RoboCupJunior Rescue Line?', answer: 'We build an autonomous robot to follow a black line through a course with hazards and an evacuation zone.' },
  { question: 'What is Bob?', answer: 'We built Bob, a LEGO SPIKE Prime robot, for RoboCupJunior Rescue Line.' },
  { question: 'How does Bob follow the line?', answer: 'We use colour sensors on the bottom of Bob to read the black line and control the motors.' },
  { question: 'What does Bob do when it sees green?', answer: 'Bob goes straight with no green or green only on the left, turns right for green only on the right, and turns left for green on the bottom-left and top-right diagonal. Other marker patterns are to be added.' },
  { question: 'What happens if Bob loses the line?', answer: 'We restart the run from the last checkpoint. We have made changes so Bob does not lose the line.' },
  { question: 'Does Bob rescue victims?', answer: 'We are not attempting victim rescue this season; we are focusing on line following, intersections and obstacles.' },
  { question: 'Is Bob fully autonomous?', answer: 'We must run Bob fully autonomously, without giving it a pre-mapped field. We may calibrate it before a run.' },
  { question: 'What is on the course?', answer: 'We can encounter black lines, gaps, speed bumps, debris, obstacles, intersections, dead ends, ramps, seesaws and an evacuation zone. The course is made of tiles.' },
  { question: 'Who is on the team?', answer: 'We introduce the team on our About page.', link: 'about', linkText: 'Meet the team' },
  { question: 'Where can I see Bob running?', answer: 'We have a track testing video on our Progress page.', link: 'video', linkText: 'Watch the track testing video' },
  { question: 'What did you use to build the project?', answer: 'We used JavaScript, HTML, CSS, C++, Python and LEGO SPIKE block coding across the project, with React and Vite for the website.' },
  ...(nationalsAvailable(nationals) ? [{
    question: 'Are you competing at nationals?',
    answer: `${nationals.eventName} is on ${formatNationalsDates(nationals.startDate, nationals.endDate)}${nationals.cityVenue ? ` in ${nationals.cityVenue}` : ''}.${nationals.result ? ` ${nationals.result}` : ''}`,
    link: 'nationals',
    linkText: 'See Nationals details',
  }] : []),
];

export const teamMembers = [
  { name: 'Adit Jayden Paul', role: 'Coder', confirmed: true, title: 'Co-captain', description: "Designed the website, worked on the robot's logic and helped with the poster." },
  { name: 'Ritu Pawar', role: 'Coder', confirmed: true },
  { name: 'Malhar Mane', role: 'Roboticist', confirmed: true, title: 'Captain', description: 'Built half of the robot and made the poster.' },
  { name: 'Shubhangi Das', role: 'Graphic Design & Hardware', confirmed: true, description: 'Built half of the robot, made the presentation and worked on the robot\'s logic.' },
];

// TODO(team): ask the team what Ritu worked on, then add a description

export const funFacts = [
  'Bob is a LEGO SPIKE Prime robot built by Spare Change Studios for RoboCupJunior Rescue Line.',
  'Rescue Line robots must be fully autonomous.',
  'Teams cannot give the robot information about the field in advance.',
  'Calibration before a run is allowed.',
  'The course uses 30 cm tiles with a black line 1–2 cm wide.',
  'Gaps in the line can be up to 20 cm.',
  'Green markers are 25 mm squares.',
  'The start tile is a checkpoint.',
];
