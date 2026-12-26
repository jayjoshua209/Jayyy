// Everything written on the site lives here. Edit this file to update the portfolio.
// Leave a link as '' and its button stays hidden.

export const profile = {
  name: 'Jayarathinam J L',
  short: 'JAY',
  role: 'Python & Web Developer',
  email: 'jayjoshua209@gmail.com',
  phone: '+91 90873 94544',
  location: 'Valasaravakkam, Chennai',
  resume: '/Jayarathinam-JL-Resume.pdf',
  github: '',
  linkedin: '',
};

export const intro =
  'I work with Python, Django and React, and I am looking for an entry-level opportunity.';

export const objective = [
  'I am a motivated and detail-oriented Python Developer fresher seeking an entry-level opportunity to apply my knowledge of Python, SQL, and web development.',
  'I am eager to develop efficient software solutions, enhance my technical skills, and contribute to the growth of a dynamic organization while continuously learning new technologies.',
];

export const projects = [
  {
    id: 'doctor',
    name: 'Doctor Appointment Booking System',
    stack: ['Python', 'Django', 'MySQL', 'REST API'],
    points: [
      'Built RESTful APIs using Python, Django, and MySQL to manage doctors, patients, and appointments.',
      'Implemented CRUD operations for booking, updating, viewing, and cancelling appointments.',
      'Handled JSON request/response flow with exception handling.',
      'Tested and validated API endpoints using Postman.',
    ],
    live: '',
    code: '',
  },
  {
    id: 'student',
    name: 'Student Management System',
    stack: ['Python', 'Supabase'],
    points: [
      'Developed a console-based application using Python and Supabase to manage student records.',
      'Implemented full CRUD operations: add, view, search, update, and delete.',
      'Used functions, exception handling, and database queries with Supabase connectivity for data storage.',
    ],
    live: '',
    code: '',
  },
  {
    id: 'equitiqe',
    name: 'Equitiqe',
    context: 'Client website I worked on during my internship at Zhaivon Digital',
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    points: [
      'Built and modified reusable React components using HTML, CSS, and JavaScript.',
      'Developed responsive web pages, fixed bugs, and resolved frontend issues to improve usability.',
    ],
    live: '',
    code: '',
  },
  {
    id: 'elite',
    name: 'Elite Groupz',
    context: 'Client website I worked on during my internship at Zhaivon Digital',
    stack: ['Web Development'],
    points: [
      'Developed and maintained website features during internship.',
      'Implemented UI improvements and responsive design to enhance user experience.',
    ],
    live: '',
    code: '',
  },
];

export const experience = {
  company: 'Zhaivon Digital',
  role: 'Web Development Intern',
  dates: 'March 2026 to August 2026',
  points: [
    'Worked on real-world client projects, building and enhancing the Elite Groupz and Equitiqe websites.',
    'Developed responsive frontend UI and website features based on client requirements.',
    'Performed debugging, testing, and issue resolution to deliver stable, reliable features.',
    'Strengthened problem-solving and teamwork skills in a live project environment.',
  ],
};

export const skills = [
  { group: 'Programming languages', items: ['Python', 'HTML', 'CSS', 'JavaScript (React.js)'] },
  { group: 'Framework', items: ['Django (REST API)'] },
  { group: 'Databases', items: ['MySQL', 'Supabase'] },
  { group: 'Tools', items: ['VS Code', 'GitHub', 'Claude'] },
];

export const education = [
  {
    school: 'Madha Engineering College, Anna University',
    course: 'Bachelor of Engineering in Computer Science and Engineering',
    years: '2021 to 2025',
    score: '7.25',
    scoreLabel: 'CGPA',
  },
  {
    school: 'Cluny Matric Hr. Sec. School',
    course: 'Higher Secondary',
    years: '2020 to 2021',
    score: '80%',
    scoreLabel: 'Final exams',
  },
  {
    school: 'Cluny Matric Hr. Sec. School',
    course: 'SSLC',
    years: '2018 to 2019',
    score: '73%',
    scoreLabel: 'Final exams',
  },
];

// Numbers shown under the hero. Each one comes from the resume.
export const stats = [
  { value: '4', label: 'Projects' },
  { value: '2', label: 'Client websites' },
  { value: '8', label: 'Technologies' },
  { value: '7.25', label: 'CGPA' },
];

export const services = [
  { id: 'api', title: 'REST APIs', text: 'RESTful APIs with Python, Django and MySQL, handling JSON requests and responses.' },
  { id: 'ui', title: 'Responsive frontend', text: 'Responsive web pages and reusable React components with HTML, CSS and JavaScript.' },
  { id: 'data', title: 'Databases and CRUD', text: 'Create, view, update and delete operations with MySQL and Supabase.' },
  { id: 'test', title: 'Testing and debugging', text: 'Debugging, issue resolution and API endpoint testing with Postman.' },
];
