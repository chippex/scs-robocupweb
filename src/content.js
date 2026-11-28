export const REPO_URL = '';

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
  { label: 'Approach', value: 'Autonomous, sensor-driven' },
  { label: 'Evidence', value: 'Every change tested and logged' },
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
    title: 'Line tracking',
    text: 'Bob the Build uses colour sensors to detect and follow a black line. Sensor model, placement, thresholds and filtering will be documented once supplied.',
    points: ['Sensor placement relative to the wheels', 'Green markers at the sides of the line', 'Recovery after losing the line'],
  },
  {
    id: 'mechanical',
    title: 'Mechanical build',
    text: 'The LEGO SPIKE Prime chassis, wheel choice and mounting decisions, plus every mechanical revision and the reason it was made.',
    points: ['Chassis layout and centre of mass', 'Wheel and motor arrangement', 'Revisions driven by test failures'],
  },
  {
    id: 'control',
    title: 'Steering & control',
    text: 'How the detected line position becomes left and right motor speeds. PID control will only be documented if it is actually part of the robot’s code.',
    points: ['Program structure and states', 'Steering and motor control', 'Only techniques actually implemented'],
  },
  {
    id: 'decisions',
    title: 'Calibration & rescue',
    text: 'How the robot is calibrated to each venue’s surface and lighting, and the logic that changes behaviour at intersections and obstacles. The survivor pickup method is still to be announced (TBA).',
    points: ['Calibration routine and duration', 'Behaviour changes at obstacles', 'Survivor pickup: TBA'],
  },
];
export const specRows = [
  { label: 'Robot', value: 'Bob the Build', status: 'confirmed' },
  { label: 'Platform', value: 'LEGO SPIKE Prime', status: 'confirmed' },
  { label: 'Competition', value: 'RoboCupJunior Line Rescue', status: 'confirmed' },
  { label: 'Sensing', value: 'Colour sensors: black line and green markers', status: 'confirmed' },
  { label: 'Drive motors', value: 'Model and count to be supplied', status: 'needed' },
  { label: 'Wheels', value: 'Type and diameter to be supplied', status: 'needed' },
  { label: 'Dimensions & mass', value: 'To be supplied', status: 'needed' },
  { label: 'Survivor pickup', value: 'TBA', status: 'needed' },
];

export const greenCases = [
  { id: 'left', label: 'Green on the left', action: 'Turn left' },
  { id: 'right', label: 'Green on the right', action: 'Turn right' },
  { id: 'both', label: 'Green on both sides', action: 'U-turn' },
];

export const logEntries = [
  { phase: '01', date: 'Early Preparation', title: 'Team and challenge', text: 'The team has assigned responsibilities and is organizing its work around the RoboCupJunior Line Rescue challenge.', status: 'pending' },
  { phase: '02', date: 'Design Phase', title: 'Robot planning', text: 'Planning is focused on a LEGO SPIKE Prime robot, its sensor placement and the design choices needed for line rescue.', status: 'pending' },
  { phase: '03', date: 'Programming Phase', title: 'Sensing and control', text: 'Development focuses on line-following logic and exploring colour detection for course cues, without assuming unverified sensor results.', status: 'pending' },
  { phase: '04', date: 'Testing Phase', title: 'Reliability and preparation', text: 'Testing will focus on repeatable line tracking, debugging and preparing the robot for RoboCupJunior. Measurements and results are not yet recorded here.', status: 'pending' },
];

export const testingRows = [
  { test: 'Line-following consistency', measure: 'Completion rate over repeated runs', data: 'Awaiting measurements' },
  { test: 'Speed', measure: 'Time to complete a defined course', data: 'Awaiting measurements' },
  { test: 'Intersection handling', measure: 'Correct turns out of total intersections', data: 'Awaiting measurements' },
  { test: 'Sensor calibration', measure: 'Readings on black and white surfaces', data: 'Awaiting measurements' },
];

export const testRuns = [];

export const journalEntries = [
  { tag: 'Early Preparation', title: 'Team formation and roles', text: 'The team has organized responsibilities: Malhar leads, Shubhangi handles graphic design, and Ritu and Adit work as coders. The shared focus is preparing for RoboCupJunior Line Rescue.' },
  { tag: 'Design Phase', title: 'Robot planning', text: 'Planning centers on a LEGO SPIKE Prime robot that can follow a line and respond to course features. Chassis layout, wheel arrangement and sensor placement remain design considerations to evaluate.' },
  { tag: 'Programming Phase', title: 'Line-following logic', text: 'The control logic is being developed around reading the line, deciding how to steer and driving the motors. The team is considering how to make those decisions clear and easier to debug.' },
  { tag: 'Sensor Exploration', title: 'Computer vision and colour detection', text: 'The team is exploring computer-vision ideas and colour detection for recognizing the black line and possible course markers. Sensor readings can vary with surface and lighting, so thresholds and behaviour need careful evaluation.' },
  { tag: 'Testing Phase', title: 'Testing and reliability', text: 'Testing and debugging should examine how consistently the robot follows the line, responds to intersections and recovers when it loses the line. No test metrics or completed results are claimed here.' },
  { tag: 'Competition Preparation', title: 'Preparing for RoboCupJunior', text: 'Preparation is focused on reviewing the Line Rescue task, refining the robot and recording observations from practice. The competition is in the second week of December (December 8–14); no exact day is confirmed.' },
];

export const eventFacts = [
  { label: 'Event', value: 'RoboCupJunior' },
  { label: 'Date', value: 'Second week of December (December 8–14)' },
  { label: 'Venue', value: 'To be supplied' },
  { label: 'Result', value: 'To be supplied' },
];

export const galleryItems = [
  { id: 'build', title: 'Chassis build', tag: 'Hardware', from: 'left', span: 'g-wide', note: 'Placeholder. Add a photo of the chassis during or after the build.' },
  { id: 'sensors', title: 'Sensor mounting', tag: 'Electronics', from: 'down', span: 'g-narrow', note: 'Placeholder. Add a close-up of the sensors and their position.' },
  { id: 'code', title: 'Code screenshot', tag: 'Software', from: 'up', span: 'g-narrow', note: 'Placeholder. Add a screenshot of the control program.' },
  { id: 'track', title: 'Track testing', tag: 'Testing', from: 'right', span: 'g-wide', note: 'Placeholder. Add a photo or frame from a test run.' },
];

export const teamMembers = [
  { name: 'Adit Jayden Paul', role: 'Coder', confirmed: true },
  { name: 'Ritu Pawar', role: 'Coder', confirmed: true },
  { name: 'Malhar Mane', role: 'Team Leader', confirmed: true },
  { name: 'Shubhangi Das', role: 'Graphic Designer', confirmed: true },
];

export const repoNotes = [
  'Source code and documentation will be linked here once the repository is available.',
  'Build history and release notes can be added when the project reaches a stable version.',
];
