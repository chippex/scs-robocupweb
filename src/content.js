export const REPO_URL = 'https://github.com/chippex/scs-robocupweb';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'robot', label: 'Robot' },
  { id: 'testing', label: 'Testing' },
  { id: 'journal', label: 'Journal' },
  { id: 'about', label: 'About' },
];

export const overviewFacts = [
  { label: 'Competition', value: 'RoboCupJunior Line Rescue' },
  { label: 'Platform', value: 'LEGO SPIKE Prime' },
  { label: 'Approach', value: 'Colour sensors and motor control' },
  { label: 'Progress', value: 'Notes from our robot project' },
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
    title: 'Following the black line',
    text: 'We are planning how Bob’s colour sensors can find the black line and how the robot can correct its path when the line moves under the sensors.',
    points: ['Where the sensors sit', 'Green markers appear at the sides of the line, never in place of it', 'What Bob should do if it loses the line'],
  },
  {
    id: 'mechanical',
    title: 'Bob’s build',
    text: 'Bob uses LEGO SPIKE Prime. We still need to write down the chassis and wheel details.',
    points: ['Chassis layout', 'Wheel and motor setup', 'Changes we make after testing'],
  },
  {
    id: 'control',
    title: 'Motor control',
    text: 'We are working out how sensor readings should affect the left and right motors. We have not added details of the control program yet.',
    points: ['How the program reads sensors', 'How Bob chooses a direction', 'How the motors respond'],
  },
  {
    id: 'decisions',
    title: 'Course features',
    text: 'We are working on how Bob handles intersections and obstacles. Green markers tell Bob when to turn.',
    points: ['Intersections', 'Obstacles', 'Green-marker turns'],
  },
];

// TODO(team): Add the motor, wheel, size, and mass details when confirmed.
export const specRows = [
  { label: 'Robot', value: 'Bob the Build', status: 'confirmed' },
  { label: 'Platform', value: 'LEGO SPIKE Prime', status: 'confirmed' },
  { label: 'Competition', value: 'RoboCupJunior Line Rescue', status: 'confirmed' },
  { label: 'Sensing', value: 'Colour sensors for reading the black line', status: 'confirmed' },
  { label: 'Drive motors', value: 'We have not recorded the motor details yet.', status: 'needed' },
  { label: 'Wheels', value: 'We have not recorded the wheel details yet.', status: 'needed' },
  { label: 'Dimensions & mass', value: 'We have not recorded Bob’s size or mass yet.', status: 'needed' },
];

export const greenCases = [
  { id: 'left', label: 'Green only on the left', action: 'Go straight' },
  { id: 'right', label: 'Green only on the right', action: 'Turn right' },
  { id: 'diagonal', label: 'Green on the diagonal (bottom-left and top-right)', action: 'Turn left' },
  { id: 'both', label: 'Green on both sides', action: 'U-turn' },
];

// TODO(team): Confirm what Bob does with green on the other diagonal (top-left and bottom-right).
export const logEntries = [
  { phase: '01', date: 'Early Preparation', title: 'Our team and the challenge', text: 'We have assigned team roles and are planning Bob for RoboCupJunior Line Rescue.', status: 'pending' },
  { phase: '02', date: 'Design Phase', title: 'Planning Bob', text: 'We are planning the LEGO SPIKE Prime build, including where the colour sensors should sit.', status: 'pending' },
  { phase: '03', date: 'Programming Phase', title: 'Reading the line', text: 'We are working on line-following logic and Bob’s response to green markers.', status: 'pending' },
  { phase: '04', date: 'Testing Phase', title: 'Checking reliability', text: 'We need to test line tracking, debug problems and prepare Bob for RoboCupJunior. We have not logged test measurements here yet.', status: 'pending' },
];

export const testingRows = [
  { test: 'Line following', measure: 'Whether Bob stays on the line over repeated runs', data: 'We have not logged repeated runs yet.' },
  { test: 'Course time', measure: 'Time Bob takes to follow a course', data: 'We have not logged timed runs yet.' },
  { test: 'Intersections', measure: 'Whether Bob takes the intended turn', data: 'We have not logged intersection tests yet.' },
  { test: 'Colour sensing', measure: 'Readings from black and white surfaces', data: 'We have not logged sensor readings yet.' },
];

// TODO(team): Add test observations and measurements after recording real runs.
export const testRuns = [];

export const journalEntries = [
  { tag: 'Early Preparation', title: 'Our team and roles', text: 'We have divided the work across the team: Malhar is our roboticist, Shubhangi designs graphics, and Ritu and Adit code. We are preparing Bob for RoboCupJunior Line Rescue.' },
  { tag: 'Design Phase', title: 'Planning Bob’s robot', text: 'We are planning a LEGO SPIKE Prime robot for line rescue. We still need to settle and record details such as the chassis layout, wheels and sensor placement.' },
  { tag: 'Programming Phase', title: 'Working on line following', text: 'We are developing the logic for reading the line, choosing how to steer and controlling the motors. We want the code to be clear enough to debug as we test.' },
  { tag: 'Sensor Exploration', title: 'Trying colour detection', text: 'We use colour readings to follow the black line. Surface and lighting can affect readings, so we check them during testing.' },
  { tag: 'Testing Phase', title: 'Testing Bob’s reliability', text: 'We need to check how Bob follows the line, handles intersections and responds if it loses the line. We have not added test results or measurements yet.' },
  { tag: 'Competition Preparation', title: 'Getting ready for RoboCupJunior', text: 'We are reviewing the Line Rescue task and preparing Bob for the event. RoboCupJunior is in the second week of December (December 8–14); we do not have a confirmed competition day.' },
];

// TODO(team): Confirm the competition day; add the venue and result only when verified.
export const eventFacts = [
  { label: 'Event', value: 'RoboCupJunior' },
  { label: 'Date', value: 'Second week of December (December 8–14)' },
  { label: 'Venue', value: 'We have not listed the venue yet.' },
  { label: 'Result', value: 'We have not recorded a result.' },
];

// TODO(team): Add more project photos when the team has images to share.
export const galleryItems = [
  { id: 'chassis-front', title: 'Chassis, front view', tag: 'Hardware', from: 'left', span: 'g-narrow', src: '/photos/robot-chassis-1.jpg', alt: 'A small wheeled robot faces the camera on a tabletop.', width: 1600, height: 1200, note: 'Bob faces the camera on a tabletop.' },
  { id: 'sensors', title: 'Sensor mounting', tag: 'Electronics', from: 'down', span: 'g-narrow', src: '/photos/robot-sensors.jpg', alt: 'A white rectangular unit with two circular openings is mounted above black LEGO pieces.', width: 1600, height: 1200, note: 'A close view of the white unit and black LEGO pieces.' },
  { id: 'code', title: 'Code screenshot', tag: 'Software', from: 'up', span: 'g-narrow', src: '/photos/code-screenshot.png', alt: 'A block-based programming workspace with a coloured palette at the left and coloured blocks on the canvas.', width: 1600, height: 826, fit: 'contain', note: 'A block-based programming workspace.' },
];

export const teamMembers = [
  { name: 'Adit Jayden Paul', role: 'Coder', confirmed: true },
  { name: 'Ritu Pawar', role: 'Coder', confirmed: true },
  { name: 'Malhar Mane', role: 'Roboticist', confirmed: true },
  { name: 'Shubhangi Das', role: 'Graphic Designer', confirmed: true },
];

export const repoNotes = [
  'This is the repository for our team website.',
  'We use it to update the site as we work on Bob.',
];
